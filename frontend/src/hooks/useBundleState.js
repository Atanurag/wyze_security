import { useCallback, useMemo, useState } from 'react';
import catalog from '../data/bundleCatalog.json';

const STORAGE_KEY = 'wyze_bundle_builder_saved_v1';
const REVIEW_CATEGORY_ORDER = ['Cameras', 'Sensors', 'Accessories', 'Plan'];

export function getLineKey(productId, variantId) {
  return variantId ? `${productId}__${variantId}` : productId;
}

function loadInitialBundleState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.quantities === 'object' && parsed.quantities !== null) {
        return {
          openStepId: parsed.openStepId !== undefined ? parsed.openStepId : catalog.initialState.openStepId,
          activeVariants: {
            ...catalog.initialState.activeVariants,
            ...(parsed.activeVariants || {}),
          },
          quantities: parsed.quantities,
          hasSavedSystem: true,
          savedAt: parsed.savedAt || null,
        };
      }
    }
  } catch {
    // Ignore corrupted storage and fall back to seeded initial state
  }

  return {
    openStepId: catalog.initialState.openStepId,
    activeVariants: { ...catalog.initialState.activeVariants },
    quantities: { ...catalog.initialState.quantities },
    hasSavedSystem: false,
    savedAt: null,
  };
}

export function useBundleState() {
  const initial = useMemo(() => loadInitialBundleState(), []);

  const [openStepId, setOpenStepId] = useState(initial.openStepId);
  const [activeVariants, setActiveVariants] = useState(initial.activeVariants);
  const [quantities, setQuantities] = useState(initial.quantities);
  const [saveFeedback, setSaveFeedback] = useState(
    initial.hasSavedSystem ? { status: 'restored', savedAt: initial.savedAt } : null
  );

  const toggleStep = useCallback((stepId) => {
    setOpenStepId((prev) => (prev === stepId ? null : stepId));
  }, []);

  const openNextStep = useCallback((currentStepId) => {
    const idx = catalog.steps.findIndex((s) => s.id === currentStepId);
    if (idx >= 0 && idx < catalog.steps.length - 1) {
      setOpenStepId(catalog.steps[idx + 1].id);
      return catalog.steps[idx + 1].id;
    }
    return null;
  }, []);

  const selectVariant = useCallback((productId, variantId) => {
    setActiveVariants((prev) => ({
      ...prev,
      [productId]: variantId,
    }));
  }, []);

  const setLineQuantity = useCallback((lineKey, nextQty, stepMeta) => {
    const clamped = Math.max(0, Math.min(99, nextQty));

    setQuantities((prev) => {
      const next = { ...prev };

      if (stepMeta?.selectionMode === 'single') {
        for (const p of stepMeta.products) {
          delete next[p.id];
        }
        if (clamped > 0) {
          next[lineKey] = 1;
        }
        return next;
      }

      if (clamped === 0) {
        delete next[lineKey];
      } else {
        next[lineKey] = clamped;
      }
      return next;
    });
  }, []);

  const stepMetaByProductId = useMemo(() => {
    const map = {};
    for (const step of catalog.steps) {
      for (const product of step.products) {
        map[product.id] = step;
      }
    }
    return map;
  }, []);

  const updateLineQuantityByKey = useCallback(
    (lineKey, deltaOrExact, isAbsolute = false) => {
      const productId = lineKey.split('__')[0];
      const stepMeta = stepMetaByProductId[productId];
      setQuantities((prev) => {
        const current = prev[lineKey] || 0;
        const target = isAbsolute ? deltaOrExact : current + deltaOrExact;
        const clamped = Math.max(0, Math.min(99, target));
        const next = { ...prev };

        if (stepMeta?.selectionMode === 'single') {
          for (const p of stepMeta.products) {
            delete next[p.id];
          }
          if (clamped > 0) {
            next[lineKey] = 1;
          }
          return next;
        }

        if (clamped === 0) {
          delete next[lineKey];
        } else {
          next[lineKey] = clamped;
        }
        return next;
      });
    },
    [stepMetaByProductId]
  );

  const getProductTotalQty = useCallback(
    (product) => {
      if (product.variants?.length) {
        return product.variants.reduce(
          (sum, variant) => sum + (quantities[getLineKey(product.id, variant.id)] || 0),
          0
        );
      }
      return quantities[product.id] || 0;
    },
    [quantities]
  );

  const getStepSelectedCount = useCallback(
    (step) => step.products.filter((product) => getProductTotalQty(product) > 0).length,
    [getProductTotalQty]
  );

  const reviewGroups = useMemo(() => {
    const byCategory = new Map(REVIEW_CATEGORY_ORDER.map((cat) => [cat, []]));

    for (const step of catalog.steps) {
      const bucket = byCategory.get(step.category);
      if (!bucket) continue;

      for (const product of step.products) {
        if (product.variants?.length) {
          for (const variant of product.variants) {
            const lineKey = getLineKey(product.id, variant.id);
            const qty = quantities[lineKey] || 0;
            if (qty > 0) {
              bucket.push({
                lineKey,
                product,
                variant,
                qty,
                unitPrice: product.price,
                compareAtPrice: product.compareAtPrice ?? null,
                lineTotal: product.price * qty,
                lineCompareTotal: product.compareAtPrice ? product.compareAtPrice * qty : null,
                showStepper: step.showStepperInReview,
                stepId: step.id,
              });
            }
          }
        } else {
          const lineKey = product.id;
          const qty = quantities[lineKey] || 0;
          if (qty > 0) {
            bucket.push({
              lineKey,
              product,
              variant: null,
              qty,
              unitPrice: product.price,
              compareAtPrice: product.compareAtPrice ?? null,
              lineTotal: product.price * qty,
              lineCompareTotal: product.compareAtPrice ? product.compareAtPrice * qty : null,
              showStepper: step.showStepperInReview,
              stepId: step.id,
            });
          }
        }
      }
    }

    return REVIEW_CATEGORY_ORDER.map((category) => ({
      category,
      items: byCategory.get(category) || [],
    })).filter((group) => group.items.length > 0);
  }, [quantities]);

  const totals = useMemo(() => {
    let activeTotal = 0;
    let compareAtTotal = 0;
    let itemCount = 0;

    for (const group of reviewGroups) {
      for (const item of group.items) {
        activeTotal += item.lineTotal;
        compareAtTotal += item.lineCompareTotal ?? item.lineTotal;
        itemCount += item.qty;
      }
    }

    const savingsTotal = Math.max(0, compareAtTotal - activeTotal);
    const monthlyFinancing = activeTotal > 0 ? activeTotal * catalog.review.financingRatio : 0;

    return {
      activeTotal,
      compareAtTotal,
      savingsTotal,
      monthlyFinancing,
      itemCount,
    };
  }, [reviewGroups]);

  const saveSystemForLater = useCallback(() => {
    const savedAt = new Date().toISOString();
    const payload = {
      openStepId,
      activeVariants,
      quantities,
      savedAt,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setSaveFeedback({ status: 'saved', savedAt });
      return true;
    } catch {
      setSaveFeedback({ status: 'error', savedAt: null });
      return false;
    }
  }, [openStepId, activeVariants, quantities]);

  const resetSavedSystem = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setOpenStepId(catalog.initialState.openStepId);
    setActiveVariants({ ...catalog.initialState.activeVariants });
    setQuantities({ ...catalog.initialState.quantities });
    setSaveFeedback(null);
  }, []);

  return {
    catalog,
    openStepId,
    setOpenStepId,
    toggleStep,
    openNextStep,
    activeVariants,
    selectVariant,
    quantities,
    setLineQuantity,
    updateLineQuantityByKey,
    getProductTotalQty,
    getStepSelectedCount,
    reviewGroups,
    totals,
    saveFeedback,
    saveSystemForLater,
    resetSavedSystem,
  };
}
