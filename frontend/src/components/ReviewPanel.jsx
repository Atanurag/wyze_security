import React from 'react';
import { GuaranteeSeal, ProductArtwork } from './ProductArtwork';
import { QuantityStepper } from './QuantityStepper';
import { FastShippingIcon, WyzePlanBadge } from './StepIcons';
import { formatMoney } from './ProductCard';

export function ReviewPanel({
  reviewConfig,
  reviewGroups,
  totals,
  saveFeedback,
  onUpdateLineQty,
  onCheckout,
  onSaveSystem,
  onResetSystem,
  onJumpToStep,
}) {
  const hasItems = totals.itemCount > 0;

  return (
    <aside id="review-panel" className="review-panel" aria-label="Your security system summary">
      <div className="review-panel__items-col">
        <div className="review-panel__header">
          <span className="review-panel__eyebrow">{reviewConfig.eyebrow}</span>
          <h2 className="review-panel__title">{reviewConfig.title}</h2>
          <p className="review-panel__subtitle">{reviewConfig.subtitle}</p>
        </div>

        {!hasItems ? (
          <div className="review-panel__empty">
            <p>Your security system is currently empty.</p>
            <button
              type="button"
              className="review-panel__empty-btn"
              onClick={() => onJumpToStep('cameras')}
            >
              Start choosing cameras
            </button>
          </div>
        ) : (
          <div className="review-panel__groups">
            {reviewGroups.map((group) => (
              <div key={group.category} className="review-group">
                <h3 className="review-group__heading">{group.category.toUpperCase()}</h3>

                <ul className="review-group__list">
                  {group.items.map((item) => {
                    const isPlan = group.category === 'Plan';
                    const billingCycle = item.product.billingCycle || '';

                    if (isPlan) {
                      const baseName = item.product.highlightSuffix
                        ? item.product.name.replace(item.product.highlightSuffix, '').trim()
                        : item.product.name;

                      return (
                        <li key={item.lineKey} className="review-line review-line--plan">
                          <div className="review-line__plan-left">
                            <WyzePlanBadge className="review-line__plan-badge" />
                            <button
                              type="button"
                              className="review-line__plan-name-btn"
                              onClick={() => onJumpToStep(item.stepId)}
                              title="Change monitoring plan"
                            >
                              <span className="review-line__plan-name">
                                {baseName}{' '}
                                {item.product.highlightSuffix && (
                                  <span className="review-line__plan-highlight">
                                    {item.product.highlightSuffix}
                                  </span>
                                )}
                              </span>
                            </button>
                          </div>

                          <div className="review-line__pricing">
                            {item.lineCompareTotal !== null && (
                              <span className="review-line__compare">
                                {formatMoney(item.lineCompareTotal, billingCycle)}
                              </span>
                            )}
                            <span className="review-line__price">
                              {formatMoney(item.lineTotal, billingCycle)}
                            </span>
                          </div>
                        </li>
                      );
                    }

                    return (
                      <li key={item.lineKey} className="review-line">
                        <div className="review-line__thumb-box">
                          <ProductArtwork
                            imageKey={item.product.imageKey}
                            variant={item.variant}
                            className="review-line__thumb"
                          />
                        </div>

                        <div className="review-line__info">
                          <span className="review-line__name">{item.product.name}</span>
                          {item.variant && (
                            <span className="review-line__variant">{item.variant.label}</span>
                          )}
                        </div>

                        {item.showStepper && (
                          <QuantityStepper
                            compact
                            value={item.qty}
                            itemName={
                              item.variant
                                ? `${item.product.name} (${item.variant.label})`
                                : item.product.name
                            }
                            onDecrement={() => onUpdateLineQty(item.lineKey, -1)}
                            onIncrement={() => onUpdateLineQty(item.lineKey, 1)}
                          />
                        )}

                        <div className="review-line__pricing">
                          {item.lineCompareTotal !== null && (
                            <span className="review-line__compare">
                              {formatMoney(item.lineCompareTotal)}
                            </span>
                          )}
                          <span className="review-line__price">
                            {item.lineTotal === 0 ? 'FREE' : formatMoney(item.lineTotal)}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            <div className="review-shipping">
              <div className="review-line__thumb-box review-shipping__icon-box">
                <FastShippingIcon className="review-shipping__icon" />
              </div>
              <span className="review-shipping__label">{reviewConfig.shipping.label}</span>
              <div className="review-line__pricing">
                <span className="review-line__compare">
                  {formatMoney(reviewConfig.shipping.compareAtPrice)}
                </span>
                <span className="review-line__price">FREE</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="review-panel__summary-col">
        <div className="review-panel__top-summary">
          <div className="review-guarantee">
            <GuaranteeSeal className="review-guarantee__seal" />
            <div className="review-guarantee__copy">
              <strong>{reviewConfig.guarantee.headline}</strong>
              <p>{reviewConfig.guarantee.body}</p>
            </div>
          </div>

          <div className="review-totals">
            {hasItems && (
              <span className="review-totals__financing">
                as low as {formatMoney(totals.monthlyFinancing, '/mo')}
              </span>
            )}
            <div className="review-totals__amounts">
              {totals.savingsTotal > 0.005 && (
                <span className="review-totals__compare">
                  {formatMoney(totals.compareAtTotal)}
                </span>
              )}
              <span className="review-totals__total">{formatMoney(totals.activeTotal)}</span>
            </div>
          </div>
        </div>

        {totals.savingsTotal > 0.005 && (
          <p className="review-savings">
            Congrats! You&apos;re saving {formatMoney(totals.savingsTotal)} on your security bundle!
          </p>
        )}

        <button
          type="button"
          className="review-checkout-btn"
          disabled={!hasItems}
          onClick={onCheckout}
        >
          {reviewConfig.ctaLabel}
        </button>

        <div className="review-save-row">
          <button
            type="button"
            className="review-save-link"
            onClick={onSaveSystem}
          >
            {reviewConfig.saveLabel}
          </button>

          {saveFeedback && (
            <div className="review-save-feedback" role="status" aria-live="polite">
              <span>
                {saveFeedback.status === 'saved'
                  ? 'System saved! Returning to this page will restore your bundle.'
                  : saveFeedback.status === 'restored'
                  ? 'Restored your previously saved system.'
                  : 'Unable to access browser storage.'}
              </span>
              <button
                type="button"
                className="review-reset-link"
                onClick={onResetSystem}
              >
                Reset to starter bundle
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
