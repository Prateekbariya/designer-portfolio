import React from 'react';

interface MarqueeStripProps {
  items: string[];
  dark?: boolean;
  reverse?: boolean;
}

export const MarqueeStrip: React.FC<MarqueeStripProps> = ({
  items,
  dark = true,
  reverse = false,
}) => {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className={`relative overflow-hidden py-5 border-y select-none ${
        dark
          ? 'bg-[#0B0D11] border-[#262A34] text-[#D4D8E1]'
          : 'bg-[#FFFFFF] border-[#E2E4E9] text-[#111318]'
      }`}
      aria-label="Core design capabilities marquee"
    >
      {/* Edge fade masks */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r ${
          dark ? 'from-[#0B0D11]' : 'from-white'
        } to-transparent`}
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l ${
          dark ? 'from-[#0B0D11]' : 'from-white'
        } to-transparent`}
      />

      <div
        className={`flex w-max items-center gap-10 hover:[animation-play-state:paused] ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="font-display text-sm sm:text-base font-medium tracking-[0.02em] uppercase">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
          </div>
        ))}
      </div>
    </div>
  );
};
