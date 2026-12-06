import React from 'react';

export function StepIcon({ type, className = '' }) {
  switch (type) {
    case 'camera':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="3" width="16" height="15" rx="3.5" />
          <circle cx="12" cy="10.5" r="3.2" />
          <circle cx="12" cy="10.5" r="1" fill="currentColor" stroke="none" />
          <path d="M9 18v2.5M15 18v2.5M6.5 21h11" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5L19.5 5.5V11.2C19.5 16.1 16.3 20.1 12 21.5C7.7 20.1 4.5 16.1 4.5 11.2V5.5L12 2.5Z" fill="#ECEEF4" />
        </svg>
      );
    case 'sensor':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="7" y="3" width="10" height="8.5" rx="2" fill="#ECEEF4" />
          <circle cx="10" cy="7.2" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14" cy="7.2" r="0.8" fill="currentColor" stroke="none" />
          <path d="M7.5 14.5C9.8 16.2 14.2 16.2 16.5 14.5" />
          <path d="M5 17.8C8.8 20.5 15.2 20.5 19 17.8" />
        </svg>
      );
    case 'protection':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.5L19 8.5V20H5V8.5L12 3.5Z" strokeOpacity="0.25" />
          <circle cx="8.5" cy="10.5" r="1.2" />
          <circle cx="12" cy="8.5" r="1.2" />
          <circle cx="15.5" cy="10.5" r="1.2" />
          <circle cx="8.5" cy="14" r="1.2" />
          <circle cx="12" cy="14" r="1.2" />
          <circle cx="15.5" cy="14" r="1.2" />
          <circle cx="8.5" cy="17.5" r="1.2" />
          <circle cx="12" cy="17.5" r="1.2" />
          <circle cx="15.5" cy="17.5" r="1.2" />
        </svg>
      );
    default:
      return null;
  }
}

export function WyzePlanBadge({ className = '' }) {
  return (
    <svg viewBox="0 0 24 26" className={className} aria-hidden="true">
      <path
        d="M12 1.5L21 5V12.2C21 18.1 17.1 22.8 12 24.5C6.9 22.8 3 18.1 3 12.2V5L12 1.5Z"
        fill="#EEF4FF"
        stroke="#4B83F0"
        strokeWidth="1.5"
      />
      <text
        x="12"
        y="14.2"
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        fill="#2B5FD9"
        fontFamily="sans-serif"
      >
        WYZE
      </text>
    </svg>
  );
}

export function FastShippingIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 28 24" className={className} fill="none" stroke="#0E9F6E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 7H8M1 10.5H7M3 14H7" />
      <path d="M9 5.5H19V16H9V5.5Z" />
      <path d="M19 9H23L26 12.5V16H19V9Z" />
      <circle cx="12.5" cy="17.5" r="2" fill="#FFFFFF" />
      <circle cx="22.5" cy="17.5" r="2" fill="#FFFFFF" />
    </svg>
  );
}
