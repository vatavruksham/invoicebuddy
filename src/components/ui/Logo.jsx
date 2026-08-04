import { useId } from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '', showText = true }) {
  const gradientId = useId();

  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Invoice sheet */}
        <rect x="12" y="8" width="40" height="48" rx="6" fill={`url(#${gradientId})`} />
        {/* Header bar */}
        <rect x="12" y="8" width="40" height="12" rx="6" fill="white" opacity="0.2" />
        <rect x="12" y="14" width="40" height="6" fill="white" opacity="0.2" />
        {/* Invoice label dash */}
        <rect x="18" y="12" width="14" height="2.5" rx="1.2" fill="white" opacity="0.95" />
        {/* Line items */}
        <rect x="18" y="26" width="18" height="2" rx="1" fill="white" opacity="0.7" />
        <rect x="40" y="26" width="8" height="2" rx="1" fill="white" opacity="0.55" />
        <rect x="18" y="32" width="16" height="2" rx="1" fill="white" opacity="0.55" />
        <rect x="40" y="32" width="8" height="2" rx="1" fill="white" opacity="0.45" />
        {/* Total strip + dollar mark */}
        <rect x="18" y="40" width="28" height="10" rx="3" fill="white" opacity="0.95" />
        <path
          d="M32 42.2v1.1m0 5.4v1.1M29.4 44.2c.5-.7 1.4-1.1 2.6-1.1 1.6 0 2.7.7 2.7 1.9 0 1.1-.8 1.6-2.2 2l-1.4.4c-1.5.4-2.3 1-2.3 2.2 0 1.3 1.2 2.1 3 2.1 1.3 0 2.3-.4 2.9-1.2"
          stroke="#059669"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <defs>
          <linearGradient
            id={gradientId}
            x1="8"
            y1="8"
            x2="56"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#059669" />
            <stop offset="1" stopColor="#1e40af" />
          </linearGradient>
        </defs>
      </svg>

      {showText && (
        <span className="text-xl font-display font-bold gradient-text tracking-tight">
          InvoiceBuddy
        </span>
      )}
    </Link>
  );
}
