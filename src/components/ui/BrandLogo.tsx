import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer precision octagonal frame */}
        <polygon
          points="10,2 26,2 34,10 34,26 26,34 10,34 2,26 2,10"
          stroke="#D7DDE2"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          fill="#11161C"
        />
        {/* Inner precision G / machined rotor geometry */}
        <path
          d="M24 12.5L21 9.5H13.5L9.5 13.5V22.5L13.5 26.5H22.5L26.5 22.5V18H17.5"
          stroke="#F1F2F3"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Precision electric blue datum indicator */}
        <rect x="24" y="16.5" width="4" height="3" fill="#4A9DCE" />
        <circle cx="13.5" cy="18" r="1.5" fill="#4A9DCE" />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-semibold tracking-[0.2em] text-offwhite sm:text-base">
            GALLARD STEEL
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-muted">
            LIMITED // PRECISION ENG.
          </span>
        </div>
      )}
    </div>
  );
};
