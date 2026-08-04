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
        <rect x="8" y="8" width="48" height="48" rx="14" fill={`url(#${gradientId})`}/>
        <rect x="20" y="18" width="24" height="3" rx="1.5" fill="#fff" opacity="0.95"/>
        <rect x="20" y="26" width="18" height="2.5" rx="1.2" fill="#fff" opacity="0.55"/>
        <rect x="20" y="32" width="20" height="2.5" rx="1.2" fill="#fff" opacity="0.45"/>
        <rect x="20" y="40" width="24" height="6" rx="3" fill="#fff"/>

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
        <span className="text-xl font-display font-semibold tracking-tight text-ink">
          InvoiceBuddy
        </span>
      )}
    </Link>
  );
}
