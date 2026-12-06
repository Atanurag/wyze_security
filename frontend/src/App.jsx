import React, { useState } from 'react';
import { useBundleState } from './hooks/useBundleState';
import { AccordionStep } from './components/AccordionStep';
import { ReviewPanel } from './components/ReviewPanel';
import { CheckoutModal, LearnMoreModal } from './components/BundleModals';

export default function App() {
  const {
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
  } = useBundleState();

  const [learnMoreData, setLearnMoreData] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const scrollToReview = () => {
    const el = document.getElementById('review-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bundle-page">
      <header className="page-hero">
        <h1 className="page-hero__title">{catalog.pageTitle}</h1>
      </header>

      <main className="bundle-layout">
        <div className="bundle-builder" aria-label="Bundle configuration steps">
          {catalog.steps.map((step, index) => (
            <AccordionStep
              key={step.id}
              step={step}
              totalSteps={catalog.steps.length}
              isOpen={openStepId === step.id}
              selectedCount={getStepSelectedCount(step)}
              nextStep={catalog.steps[index + 1] || null}
              activeVariants={activeVariants}
              quantities={quantities}
              getProductTotalQty={getProductTotalQty}
              onToggle={toggleStep}
              onNext={openNextStep}
              onReviewJump={scrollToReview}
              onSelectVariant={selectVariant}
              onChangeQuantity={setLineQuantity}
              onLearnMore={(product, variant) => setLearnMoreData({ product, variant })}
            />
          ))}
        </div>

        <ReviewPanel
          reviewConfig={catalog.review}
          reviewGroups={reviewGroups}
          totals={totals}
          saveFeedback={saveFeedback}
          onUpdateLineQty={updateLineQuantityByKey}
          onCheckout={() => setCheckoutOpen(true)}
          onSaveSystem={saveSystemForLater}
          onResetSystem={resetSavedSystem}
          onJumpToStep={(stepId) => setOpenStepId(stepId)}
        />
      </main>

      <LearnMoreModal data={learnMoreData} onClose={() => setLearnMoreData(null)} />
      <CheckoutModal
        isOpen={checkoutOpen}
        reviewGroups={reviewGroups}
        totals={totals}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
