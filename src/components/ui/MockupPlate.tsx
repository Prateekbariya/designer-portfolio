import React from 'react';
import type { Discipline, MockupVariant } from '../../types/portfolio';

interface MockupPlateProps {
  code: string;
  title: string;
  subtitle?: string;
  variant: MockupVariant;
  discipline: Discipline;
  imageSrc?: string;
  fit?: 'contain' | 'cover';
  objectPositionClass?: string;
  dark?: boolean;
  compact?: boolean;
  className?: string;
}

const disciplineBg: Record<Discipline, string> = {
  pharmaceutical: 'bg-[#EEF2F7]',
  nutraceutical: 'bg-white',
  cosmetics: 'bg-white',
  'social-media': 'bg-[#F0F1F4]',
  branding: 'bg-[#F0F0EC]',
};

const disciplineAccent: Record<Discipline, string> = {
  pharmaceutical: '#2563EB',
  nutraceutical: '#3B5E4B',
  cosmetics: '#D8CFC4',
  'social-media': '#2563EB',
  branding: '#111318',
};

export const MockupPlate: React.FC<MockupPlateProps> = ({
  code,
  title,
  subtitle,
  variant,
  discipline,
  imageSrc,
  fit = 'contain',
  objectPositionClass = 'object-center',
  dark = discipline === 'cosmetics',
  compact = false,
  className = '',
}) => {
  if (imageSrc) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${disciplineBg[discipline]} ${className}`}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <img
          src={imageSrc}
          alt={title}
          loading="lazy"
          draggable={false}
          className={`w-full h-full ${
            fit === 'cover' ? 'object-cover' : 'object-contain'
          } ${objectPositionClass} pointer-events-none select-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
        />
        {/* Transparent anti-save/copy shield */}
        <div
          className="absolute inset-0 z-10"
          aria-hidden="true"
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
    );
  }

  const accent = disciplineAccent[discipline];
  const ink = dark ? '#F5F3EF' : '#111318';
  const muted = dark ? '#9B969F' : '#646B7A';
  const cardBg = dark ? '#242027' : '#FFFFFF';
  const stroke = dark ? 'rgba(255,255,255,0.14)' : 'rgba(17,19,24,0.12)';
  const subtleGrid = dark
    ? 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 0)'
    : 'radial-gradient(rgba(17,19,24,0.06) 1px, transparent 0)';

  const renderSilhouette = () => {
    switch (variant) {
      case 'carton-box':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div
              className="relative w-[56%] h-[68%] rounded-md shadow-xl flex flex-col justify-between p-4 transition-transform duration-500 group-hover:-translate-y-1"
              style={{ background: cardBg, border: `1px solid ${stroke}` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-[9px] tracking-[0.18em]" style={{ color: accent }}>
                  {code}
                </span>
                <span className="w-5 h-1 rounded-full" style={{ background: accent }} />
              </div>
              <div>
                <div className="h-1 w-10 mb-2 rounded-full opacity-20" style={{ background: ink }} />
                <div className="font-display font-semibold text-sm leading-tight line-clamp-2" style={{ color: ink }}>
                  {title}
                </div>
                {subtitle && (
                  <div className="text-[9px] mt-1 line-clamp-1" style={{ color: muted }}>
                    {subtitle}
                  </div>
                )}
              </div>
              <div className="border-t pt-2 flex justify-between items-center" style={{ borderColor: stroke }}>
                <span className="font-mono-meta text-[8px]" style={{ color: muted }}>
                  MONO CARTON
                </span>
                <span className="font-mono-meta text-[8px]" style={{ color: ink }}>
                  350 GSM
                </span>
              </div>
              {/* Side flap illusion */}
              <div
                className="absolute top-1.5 -right-2.5 bottom-1.5 w-2.5 rounded-r-sm opacity-70"
                style={{ background: dark ? '#131015' : '#D9DFE8', border: `1px solid ${stroke}`, borderLeft: 'none' }}
              />
            </div>
          </div>
        );

      case 'blister-pack':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div
              className="w-[62%] h-[58%] rounded-xl p-4 shadow-lg grid grid-cols-5 gap-2 items-center transition-transform duration-500 group-hover:-translate-y-1"
              style={{ background: cardBg, border: `1px solid ${stroke}` }}
            >
              {Array.from({ length: 10 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-full flex items-center justify-center"
                  style={{
                    background: dark ? '#171419' : '#EEF2F7',
                    border: `1px solid ${stroke}`,
                  }}
                >
                  <div
                    className="w-[46%] h-[46%] rounded-full"
                    style={{ background: idx % 3 === 0 ? accent : stroke }}
                  />
                </div>
              ))}
            </div>
          </div>
        );

      case 'syrup-bottle':
      case 'dropper-bottle':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div className="relative flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-1.5">
              {/* Dropper / Cap */}
              <div
                className="rounded-t-md"
                style={{
                  width: variant === 'dropper-bottle' ? 18 : 34,
                  height: variant === 'dropper-bottle' ? 28 : 20,
                  background: dark ? '#0C0A0D' : '#1E2430',
                }}
              />
              {/* Collar */}
              <div
                className="rounded-t-xl"
                style={{
                  width: variant === 'dropper-bottle' ? 42 : 52,
                  height: 16,
                  background: dark ? '#342E38' : '#CBD2DC',
                }}
              />
              {/* Bottle Body */}
              <div
                className="rounded-2xl shadow-xl p-3 flex flex-col justify-between items-center text-center"
                style={{
                  width: variant === 'dropper-bottle' ? 84 : 104,
                  height: variant === 'dropper-bottle' ? 128 : 134,
                  background: cardBg,
                  border: `1px solid ${stroke}`,
                }}
              >
                <span className="font-mono-meta text-[8px] tracking-[0.2em]" style={{ color: accent }}>
                  {variant === 'dropper-bottle' ? '30 ML' : '100 ML'}
                </span>
                <div>
                  <div className="font-display text-[11px] font-semibold leading-tight line-clamp-2" style={{ color: ink }}>
                    {title}
                  </div>
                  <div className="mx-auto mt-2 h-px w-8" style={{ background: accent }} />
                </div>
                <span className="font-mono-meta text-[7px] uppercase" style={{ color: muted }}>
                  {code}
                </span>
              </div>
            </div>
          </div>
        );

      case 'protein-tub':
      case 'vitamin-jar':
      case 'cream-jar':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div className="relative flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-1.5">
              {/* Lid */}
              <div
                className="rounded-t-lg shadow-sm"
                style={{
                  width: variant === 'protein-tub' ? 132 : variant === 'cream-jar' ? 124 : 92,
                  height: variant === 'cream-jar' ? 24 : 26,
                  background: dark ? '#0C0A0D' : '#1A1D24',
                }}
              />
              {/* Jar Body */}
              <div
                className="rounded-b-2xl shadow-xl px-4 py-4 flex flex-col justify-between text-center"
                style={{
                  width: variant === 'protein-tub' ? 140 : variant === 'cream-jar' ? 128 : 104,
                  height: variant === 'cream-jar' ? 88 : variant === 'protein-tub' ? 148 : 128,
                  background: cardBg,
                  border: `1px solid ${stroke}`,
                }}
              >
                <span className="font-mono-meta text-[8px] tracking-[0.18em]" style={{ color: accent }}>
                  {code} · {variant === 'cream-jar' ? '50 ML' : variant === 'protein-tub' ? '2 LB' : '60 CAPS'}
                </span>
                <div>
                  <div className="font-display text-xs font-semibold leading-tight line-clamp-2" style={{ color: ink }}>
                    {title}
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full opacity-15" style={{ background: accent }} />
              </div>
            </div>
          </div>
        );

      case 'pouch':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div
              className="w-[54%] h-[74%] rounded-t-md rounded-b-2xl shadow-xl flex flex-col justify-between p-4 transition-transform duration-500 group-hover:-translate-y-1.5"
              style={{ background: cardBg, border: `1px solid ${stroke}` }}
            >
              <div className="border-b pb-1.5 flex justify-between" style={{ borderColor: stroke }}>
                <span className="font-mono-meta text-[7px]" style={{ color: muted }}>
                  ZIP SEAL
                </span>
                <span className="font-mono-meta text-[7px]" style={{ color: accent }}>
                  {code}
                </span>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 rounded-full mx-auto mb-2 opacity-20" style={{ background: accent }} />
                <div className="font-display text-xs font-semibold leading-tight line-clamp-2" style={{ color: ink }}>
                  {title}
                </div>
              </div>
              <div className="text-center font-mono-meta text-[7px] tracking-[0.18em]" style={{ color: muted }}>
                STAND-UP POUCH
              </div>
            </div>
          </div>
        );

      case 'shampoo-pair':
        return (
          <div className="relative flex items-end justify-center gap-3 w-full h-full pb-12">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-1.5"
              >
                <div className="w-2.5 h-4 bg-[#D8CFC4]" />
                <div
                  className="w-16 h-32 rounded-t-xl rounded-b-lg shadow-xl p-2 flex flex-col justify-between items-center text-center"
                  style={{
                    background: idx === 0 ? '#2C2730' : '#F3EEEB',
                    border: `1px solid ${stroke}`,
                  }}
                >
                  <span
                    className="font-mono-meta text-[7px]"
                    style={{ color: idx === 0 ? '#D8CFC4' : '#525866' }}
                  >
                    {idx === 0 ? 'SHAMP' : 'COND'}
                  </span>
                  <div
                    className="w-6 h-px"
                    style={{ background: idx === 0 ? '#D8CFC4' : '#111318' }}
                  />
                  <span
                    className="font-mono-meta text-[6px]"
                    style={{ color: idx === 0 ? '#A3A8B4' : '#646B7A' }}
                  >
                    300ML
                  </span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'perfume-box':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div
              className="w-[56%] h-[70%] rounded-sm shadow-2xl p-5 flex flex-col justify-between items-center text-center transition-transform duration-500 group-hover:-translate-y-1.5"
              style={{ background: '#110F13', border: '1px solid rgba(216,207,196,0.28)' }}
            >
              <span className="font-mono-meta text-[8px] tracking-[0.28em] text-[#D8CFC4]">
                {code}
              </span>
              <div className="border-y py-3 w-full border-[#D8CFC4]/25">
                <div className="font-serif-editorial italic text-lg leading-tight text-[#F7F4F0] line-clamp-2">
                  {title}
                </div>
              </div>
              <span className="font-mono-meta text-[7px] tracking-[0.24em] text-[#9B969F]">
                EAU DE PARFUM
              </span>
            </div>
          </div>
        );

      case 'tube':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div className="flex flex-col items-center transition-transform duration-500 group-hover:-translate-y-1.5">
              <div
                className="w-20 h-32 rounded-t-sm rounded-b-2xl shadow-xl p-3 flex flex-col justify-between text-center"
                style={{ background: cardBg, border: `1px solid ${stroke}` }}
              >
                <div className="h-1.5 w-full rounded-sm opacity-20" style={{ background: ink }} />
                <div className="font-display text-[10px] font-semibold leading-tight line-clamp-2" style={{ color: ink }}>
                  {title}
                </div>
                <span className="font-mono-meta text-[7px]" style={{ color: accent }}>
                  75 ML
                </span>
              </div>
              <div className="w-7 h-5 rounded-b-md" style={{ background: '#D8CFC4' }} />
            </div>
          </div>
        );

      case 'ig-carousel':
        return (
          <div className="relative flex items-center justify-center gap-2 w-full h-full px-5">
            {['01', '02', '03'].map((slide, i) => (
              <div
                key={slide}
                className={`rounded-lg shadow-md flex flex-col justify-between p-2.5 transition-transform duration-500 ${
                  i === 1 ? 'w-[40%] h-[68%] -translate-y-1.5 group-hover:-translate-y-3' : 'w-[28%] h-[58%] opacity-80'
                }`}
                style={{ background: i === 1 ? '#111318' : cardBg, border: `1px solid ${stroke}` }}
              >
                <span
                  className="font-mono-meta text-[7px]"
                  style={{ color: i === 1 ? '#3B82F6' : muted }}
                >
                  {slide}/05
                </span>
                {i === 1 ? (
                  <div className="font-display text-[10px] text-white font-semibold leading-tight line-clamp-2">
                    {title}
                  </div>
                ) : (
                  <div className="h-1 w-6 rounded-full" style={{ background: stroke }} />
                )}
                <div className="h-0.5 w-full" style={{ background: i === 1 ? '#2563EB' : stroke }} />
              </div>
            ))}
          </div>
        );

      case 'story-vertical':
        return (
          <div className="relative flex items-center justify-center w-full h-full">
            <div
              className="w-[46%] h-[82%] rounded-2xl shadow-xl p-3 flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1.5"
              style={{ background: '#111318', border: '1px solid rgba(255,255,255,0.14)' }}
            >
              <div className="flex gap-1">
                <span className="h-0.5 flex-1 bg-white rounded-full" />
                <span className="h-0.5 flex-1 bg-white/30 rounded-full" />
                <span className="h-0.5 flex-1 bg-white/30 rounded-full" />
              </div>
              <div>
                <span className="font-mono-meta text-[7px] text-[#3B82F6]">9:16 STORY</span>
                <div className="font-display text-xs text-white font-semibold mt-1 leading-tight line-clamp-2">
                  {title}
                </div>
              </div>
              <div className="rounded-full py-1 px-2 text-center bg-white text-[#111318] font-mono-meta text-[7px]">
                SWIPE UP
              </div>
            </div>
          </div>
        );

      case 'banner-wide':
        return (
          <div className="relative flex items-center justify-center w-full h-full px-6">
            <div
              className="w-full h-[58%] rounded-xl shadow-lg p-4 flex items-center justify-between gap-3 transition-transform duration-500 group-hover:-translate-y-1"
              style={{ background: '#111318', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <div className="min-w-0">
                <span className="font-mono-meta text-[7px] text-[#3B82F6]">16:9 CAMPAIGN</span>
                <div className="font-display text-xs text-white font-semibold leading-tight mt-1 line-clamp-2">
                  {title}
                </div>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#2563EB]/25 border border-[#3B82F6]/40 shrink-0 flex items-center justify-center">
                <span className="font-mono-meta text-[8px] text-white">{code}</span>
              </div>
            </div>
          </div>
        );

      case 'logo-mark':
      case 'business-card':
        return (
          <div className="relative flex items-center justify-center w-full h-full px-6">
            <div className="relative w-[72%] h-[54%]">
              <div
                className="absolute inset-0 rounded-xl shadow-lg -rotate-3 transition-transform duration-500 group-hover:-rotate-6"
                style={{ background: '#111318' }}
              />
              <div
                className="relative w-full h-full rounded-xl shadow-lg p-4 flex flex-col justify-between transition-transform duration-500 group-hover:translate-x-1"
                style={{ background: '#FFFFFF', border: `1px solid ${stroke}` }}
              >
                <div className="w-6 h-6 rounded-md bg-[#2563EB]/15 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                </div>
                <div className="font-display text-xs font-semibold text-[#111318] line-clamp-1">
                  {title}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="relative flex items-center justify-center w-full h-full p-5">
            <div
              className="w-[74%] h-[72%] rounded-xl shadow-lg p-4 flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1"
              style={{ background: cardBg, border: `1px solid ${stroke}` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-[8px] tracking-[0.18em]" style={{ color: accent }}>
                  {code}
                </span>
                <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
              </div>
              <div className="font-display font-semibold text-sm leading-tight line-clamp-2" style={{ color: ink }}>
                {title}
              </div>
              <div className="flex items-center justify-between border-t pt-2" style={{ borderColor: stroke }}>
                <span className="font-mono-meta text-[7px] uppercase" style={{ color: muted }}>
                  {variant.replace('-', ' ')}
                </span>
                <span className="h-1 w-8 rounded-full" style={{ background: accent }} />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${disciplineBg[discipline]} ${className}`}
      style={{ backgroundImage: subtleGrid, backgroundSize: '20px 20px' }}
    >
      {/* Top hairline slot label */}
      {!compact && (
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <span
            className="font-mono-meta text-[9px] tracking-[0.14em] px-2 py-0.5 rounded-full"
            style={{
              background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(17,19,24,0.06)',
              color: muted,
            }}
          >
            {code}
          </span>
          <span
            className="font-mono-meta text-[8px] tracking-[0.12em] uppercase px-2 py-0.5 rounded-full"
            style={{
              background: dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.75)',
              color: muted,
            }}
          >
            Placeholder Mockup
          </span>
        </div>
      )}

      {renderSilhouette()}
    </div>
  );
};
