import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

/**
 * Official Master Creative Designer logo lockup using the user's exact MCD cube PNG.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  showTagline = false,
  className = '',
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/mcd-cube.png"
        alt="Master Creative Designer Logo"
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        className={compact ? 'w-7 h-7 object-contain shrink-0 pointer-events-none' : 'w-9 h-9 object-contain shrink-0 pointer-events-none'}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.02em] uppercase text-[#3BA4DF] whitespace-nowrap ${
            compact ? 'text-[10.5px] sm:text-[13px]' : 'text-xs sm:text-base'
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
