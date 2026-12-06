import React from 'react';
import { StepIcon } from './StepIcons';
import { ProductCard } from './ProductCard';

export function AccordionStep({
  step,
  totalSteps,
  isOpen,
  selectedCount,
  nextStep,
  activeVariants,
  quantities,
  getProductTotalQty,
  onToggle,
  onNext,
  onReviewJump,
  onSelectVariant,
  onChangeQuantity,
  onLearnMore,
}) {
  const isOddCount = step.products.length % 2 === 1;

  return (
    <section
      className={`accordion-step ${isOpen ? 'accordion-step--open' : ''}`}
      aria-labelledby={`step-heading-${step.id}`}
    >
      <button
        type="button"
        id={`step-heading-${step.id}`}
        className="accordion-step__header"
        aria-expanded={isOpen}
        aria-controls={`step-panel-${step.id}`}
        onClick={() => onToggle(step.id)}
      >
        <span className="accordion-step__eyebrow">
          STEP {step.stepNumber} OF {totalSteps}
        </span>

        <span className="accordion-step__title-row">
          <span className="accordion-step__title-left">
            <StepIcon type={step.icon} className="accordion-step__icon" />
            <span className="accordion-step__title">{step.title}</span>
          </span>

          <span className="accordion-step__status">
            {isOpen && <span className="accordion-step__count">{selectedCount} selected</span>}
            <svg
              viewBox="0 0 12 8"
              className={`accordion-step__chevron ${isOpen ? 'accordion-step__chevron--up' : ''}`}
              aria-hidden="true"
            >
              <path d="M6 7.5L0.5 1.5H11.5L6 7.5Z" fill="currentColor" />
            </svg>
          </span>
        </span>
      </button>

      {isOpen && (
        <div id={`step-panel-${step.id}`} className="accordion-step__content">
          <div
            className={`step-products-grid ${
              step.products.length === 5 ? 'step-products-grid--five' : ''
            }`}
          >
            {step.products.map((product, index) => {
              const isLastOdd = isOddCount && index === step.products.length - 1;
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  step={step}
                  activeVariantId={activeVariants[product.id]}
                  quantities={quantities}
                  totalProductQty={getProductTotalQty(product)}
                  onSelectVariant={onSelectVariant}
                  onChangeQuantity={onChangeQuantity}
                  onLearnMore={onLearnMore}
                  isCenteredOdd={isLastOdd}
                />
              );
            })}
          </div>

          <div className="accordion-step__actions">
            {nextStep ? (
              <button
                type="button"
                className="next-step-btn"
                onClick={() => onNext(step.id)}
              >
                Next: {nextStep.shortLabel}
              </button>
            ) : (
              <button
                type="button"
                className="next-step-btn"
                onClick={onReviewJump}
              >
                Review your system
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
