import React, { useEffect } from 'react';
import { ProductArtwork } from './ProductArtwork';
import { formatMoney } from './ProductCard';

export function LearnMoreModal({ data, onClose }) {
  useEffect(() => {
    if (!data) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data, onClose]);

  if (!data) return null;
  const { product, variant } = data;
  const billingCycle = product.billingCycle || '';

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="learn-more-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close product details">
          ×
        </button>

        <div className="modal-product-hero">
          <ProductArtwork imageKey={product.imageKey} variant={variant} className="modal-product-img" />
          <div>
            {product.badge && <span className="product-card__badge modal-badge">{product.badge}</span>}
            <h3 id="learn-more-title" className="modal-title">{product.name}</h3>
            {variant && <p className="modal-variant-tag">Selected finish: {variant.label}</p>}
            <div className="modal-price-row">
              {product.compareAtPrice !== undefined && product.compareAtPrice !== null && (
                <span className="product-card__compare">
                  {formatMoney(product.compareAtPrice, billingCycle)}
                </span>
              )}
              <span className="modal-price">
                {product.price === 0 ? 'FREE' : formatMoney(product.price, billingCycle)}
              </span>
            </div>
          </div>
        </div>

        <p className="modal-desc">{product.description}</p>

        {product.specs?.length > 0 && (
          <ul className="modal-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        )}

        <div className="modal-actions">
          <button type="button" className="review-checkout-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export function CheckoutModal({ isOpen, reviewGroups, totals, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close checkout confirmation">
          ×
        </button>

        <div className="checkout-confirm-badge">✓</div>
        <h3 id="checkout-modal-title" className="modal-title">Bundle ready for checkout</h3>
        <p className="modal-desc">
          Your custom Wyze security system includes {totals.itemCount} item
          {totals.itemCount === 1 ? '' : 's'} with Fast Shipping included free.
        </p>

        <div className="checkout-summary-list">
          {reviewGroups.map((group) => (
            <div key={group.category} className="checkout-summary-group">
              <div className="checkout-summary-cat">{group.category}</div>
              {group.items.map((item) => (
                <div key={item.lineKey} className="checkout-summary-row">
                  <span>
                    {item.product.name}
                    {item.variant ? ` (${item.variant.label})` : ''} × {item.qty}
                  </span>
                  <strong>
                    {item.lineTotal === 0
                      ? 'FREE'
                      : formatMoney(item.lineTotal, item.product.billingCycle || '')}
                  </strong>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="checkout-summary-total">
          <span>Estimated Total</span>
          <strong>{formatMoney(totals.activeTotal)}</strong>
        </div>
        {totals.savingsTotal > 0.005 && (
          <p className="review-savings">You saved {formatMoney(totals.savingsTotal)} on this bundle.</p>
        )}

        <div className="modal-actions">
          <button type="button" className="review-checkout-btn" onClick={onClose}>
            Continue configuring
          </button>
        </div>
      </div>
    </div>
  );
}
