import React from 'react';
import { ProductArtwork } from './ProductArtwork';
import { QuantityStepper } from './QuantityStepper';
import { getLineKey } from '../hooks/useBundleState';

export function formatMoney(amount, billingCycle = '') {
  return `$${amount.toFixed(2)}${billingCycle}`;
}

export function ProductCard({
  product,
  step,
  activeVariantId,
  quantities,
  totalProductQty,
  onSelectVariant,
  onChangeQuantity,
  onLearnMore,
  isCenteredOdd = false,
}) {
  const hasVariants = Boolean(product.variants?.length);
  const currentVariant = hasVariants
    ? product.variants.find((v) => v.id === activeVariantId) || product.variants[0]
    : null;

  const activeKey = getLineKey(product.id, currentVariant?.id);
  const activeQty = quantities[activeKey] || 0;
  const isSelected = totalProductQty > 0;
  const billingCycle = product.billingCycle || '';
  const maxQty = step.selectionMode === 'single' ? 1 : 99;

  return (
    <article
      className={`product-card ${isSelected ? 'product-card--selected' : ''} ${
        isCenteredOdd ? 'product-card--centered' : ''
      }`}
    >
      {product.badge && <span className="product-card__badge">{product.badge}</span>}

      <div className="product-card__media">
        <ProductArtwork
          imageKey={product.imageKey}
          variant={currentVariant}
          className="product-card__img"
        />
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__desc">
          {product.description}{' '}
          <button
            type="button"
            className="product-card__learn-more"
            onClick={() => onLearnMore(product, currentVariant)}
          >
            Learn More
          </button>
        </p>

        {hasVariants && (
          <div className="product-card__variants" role="radiogroup" aria-label={`${product.name} color options`}>
            {product.variants.map((variant) => {
              const isChipActive = variant.id === currentVariant.id;
              const chipQty = quantities[getLineKey(product.id, variant.id)] || 0;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={isChipActive}
                  className={`variant-chip ${isChipActive ? 'variant-chip--active' : ''}`}
                  onClick={() => onSelectVariant(product.id, variant.id)}
                >
                  <span className="variant-chip__swatch">
                    <ProductArtwork
                      imageKey={product.imageKey}
                      variant={variant}
                      className="variant-chip__thumb"
                    />
                  </span>
                  <span className="variant-chip__label">{variant.label}</span>
                  {chipQty > 0 && (
                    <span className="variant-chip__count" title={`${chipQty} in bundle`}>
                      {chipQty}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <div className="product-card__footer">
          <QuantityStepper
            value={activeQty}
            max={maxQty}
            itemName={currentVariant ? `${product.name} (${currentVariant.label})` : product.name}
            onDecrement={() => onChangeQuantity(activeKey, activeQty - 1, step)}
            onIncrement={() => onChangeQuantity(activeKey, activeQty + 1, step)}
          />

          <div className="product-card__pricing">
            {product.compareAtPrice !== undefined && product.compareAtPrice !== null && (
              <span className="product-card__compare">
                {formatMoney(product.compareAtPrice, billingCycle)}
              </span>
            )}
            <span className="product-card__price">
              {product.price === 0 ? 'FREE' : formatMoney(product.price, billingCycle)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
