import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

/**
 * Vector recreation of the Master Creative Designer (MCD) 3D cube emblem.
 * Scales crisply on retina/dark glass surfaces with zero pixelation.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  showTagline = false,
  className = '',
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* 3D MCD Isometric Cube Mark */}
      <svg
        viewBox="0 0 64 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'w-7 h-7 shrink-0' : 'w-9 h-9 shrink-0'}
        aria-hidden="true"
      >
        {/* Top Face (M) */}
        <polygon points="32,4 58,15 32,26 6,15" fill="#329AD6" />
        <text
          x="32"
          y="18.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="800"
          fontFamily="Bricolage Grotesque, sans-serif"
          transform="scale(1.15, 0.72) translate(-4.2, 6)"
        >
          M
        </text>

        {/* Left Face (C) */}
        <polygon points="6,17.5 30.5,28 30.5,63 6,52.5" fill="#2E96D3" />
        <text
          x="18.2"
          y="48"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="24"
          fontWeight="800"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          C
        </text>

        {/* Right Face (D) */}
        <polygon points="33.5,28 58,17.5 58,52.5 33.5,63" fill="#3BA4DF" />
        <text
          x="45.8"
          y="48"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="24"
          fontWeight="800"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          D
        </text>
      </svg>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.02em] uppercase text-[#3BA4DF] whitespace-nowrap ${
            compact ? 'text-[12px] sm:text-[13px]' : 'text-sm sm:text-base'
          }`}
        >
          Master Creative Designer
        </span>
        {showTagline && (
          <span className="text-[10px] sm:text-[11px] tracking-[0.08em] text-[#CBD5E1] mt-1 font-normal">
            — We design your dreams —
          </span>
        )}
      </span>
    </span>
  );
};
