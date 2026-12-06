import React from 'react';

export function QuantityStepper({
  value,
  onDecrement,
  onIncrement,
  itemName,
  max = 99,
  compact = false,
}) {
  return (
    <div className={`qty-stepper ${compact ? 'qty-stepper--compact' : ''}`} role="group" aria-label={`Quantity for ${itemName}`}>
      <button
        type="button"
        className="qty-stepper__btn"
        onClick={onDecrement}
        disabled={value <= 0}
        aria-label={`Decrease quantity of ${itemName}`}
      >
        −
      </button>
      <span className="qty-stepper__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="qty-stepper__btn"
        onClick={onIncrement}
        disabled={value >= max}
        aria-label={`Increase quantity of ${itemName}`}
      >
        +
      </button>
    </div>
  );
}
