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
        <rect x="14" y="8" width="36" height="48" rx="5" fill={`url(#${gradientId})`} />
        <path d="M38 8 L50 20 L38 20 Z" fill="white" opacity="0.35" />
        <rect x="22" y="26" width="20" height="2.5" rx="1" fill="white" opacity="0.85" />
        <rect x="22" y="32" width="14" height="2" rx="1" fill="white" opacity="0.55" />
        <rect x="22" y="37" width="16" height="2" rx="1" fill="white" opacity="0.55" />
        <rect x="22" y="44" width="20" height="2.5" rx="1" fill="white" opacity="0.75" />
        <path
          d="M50 10 L51.5 6 L53 10 L57 11.5 L53 13 L51.5 17 L50 13 L46 11.5 Z"
          fill="#10b981"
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
