import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { SocialCreativeItem } from '../../types/portfolio';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { MockupPlate } from './MockupPlate';

interface SocialLightboxProps {
  creative: SocialCreativeItem | null;
  allCreatives: SocialCreativeItem[];
  onClose: () => void;
  onNavigate: (item: SocialCreativeItem) => void;
}

const aspectClass: Record<SocialCreativeItem['aspect'], string> = {
  square: 'aspect-square max-h-[68vh]',
  portrait: 'aspect-[4/5] max-h-[70vh]',
  story: 'aspect-[9/16] max-h-[72vh]',
  landscape: 'aspect-video max-h-[62vh]',
};

export const SocialLightbox: React.FC<SocialLightboxProps> = ({
  creative,
  allCreatives,
  onClose,
  onNavigate,
}) => {
  useBodyScrollLock(Boolean(creative));
  const [lens, setLens] = useState<{ active: boolean; x: number; y: number; pctX: number; pctY: number }>({
    active: false,
    x: 0,
    y: 0,
    pctX: 50,
    pctY: 50,
  });

  useEffect(() => {
    setLens((prev) => ({ ...prev, active: false }));
  }, [creative?.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setLens({ active: true, x, y, pctX, pctY });
  };

  useEffect(() => {
    if (!creative) return;
    const currentIndex = allCreatives.findIndex((c) => c.id === creative.id);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && allCreatives.length > 1) {
        onNavigate(allCreatives[(currentIndex + 1) % allCreatives.length]);
      }
      if (e.key === 'ArrowLeft' && allCreatives.length > 1) {
        onNavigate(allCreatives[(currentIndex - 1 + allCreatives.length) % allCreatives.length]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [creative, allCreatives, onClose, onNavigate]);

  const currentIndex = creative ? allCreatives.findIndex((c) => c.id === creative.id) : -1;

  return (
    <AnimatePresence>
      {creative && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={creative.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0A0C10]/95 backdrop-blur-lg flex flex-col justify-between p-4 sm:p-6"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono-meta text-xs text-[#3B82F6]">{creative.code}</span>
              <span className="text-xs sm:text-sm text-[#A3A8B4]">
                {creative.category} · {creative.formatLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close creative preview"
              className="w-10 h-10 rounded-full border border-[#262A34] bg-[#161920] text-white flex items-center justify-center hover:bg-white hover:text-[#111318] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Canvas */}
          <div
            className="flex items-center justify-center gap-3 sm:gap-6 max-w-6xl w-full mx-auto my-4 flex-1 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                onNavigate(allCreatives[(currentIndex - 1 + allCreatives.length) % allCreatives.length])
              }
              aria-label="Previous creative"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full border border-[#262A34] bg-[#161920] text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={creative.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onMouseMove={creative.imageSrc ? handleMouseMove : undefined}
              onMouseLeave={() => setLens((prev) => ({ ...prev, active: false }))}
              onContextMenu={(e) => e.preventDefault()}
              className={`relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-[#262A34] ${
                creative.imageSrc ? 'cursor-zoom-in' : ''
              } ${aspectClass[creative.aspect]}`}
            >
              <MockupPlate
                code={creative.code}
                title={creative.title}
                subtitle={creative.platform}
                variant={creative.mockupVariant}
                discipline="social-media"
                imageSrc={creative.imageSrc}
                dark={creative.mockupVariant === 'story-vertical' || creative.mockupVariant === 'banner-wide'}
              />

              {/* Circular Binoculars / Magnifier Zoom Lens */}
              {creative.imageSrc && lens.active && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute w-[190px] h-[190px] rounded-full border-2 border-[#38BDF8] shadow-[0_0_30px_rgba(0,0,0,0.65),0_0_18px_rgba(56,189,248,0.45)] z-30"
                  style={{
                    left: `${lens.x - 95}px`,
                    top: `${lens.y - 95}px`,
                    backgroundImage: `url(${creative.imageSrc})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '250% 250%',
                    backgroundPosition: `${lens.pctX}% ${lens.pctY}%`,
                  }}
                />
              )}
            </motion.div>

            <button
              type="button"
              onClick={() => onNavigate(allCreatives[(currentIndex + 1) % allCreatives.length])}
              aria-label="Next creative"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full border border-[#262A34] bg-[#161920] text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption Bar */}
          <div
            className="max-w-3xl w-full mx-auto text-center space-y-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
              {creative.title}
            </h3>
            <p className="text-sm text-[#A3A8B4]">{creative.caption}</p>
            <p className="font-mono-meta text-[11px] text-[#6B7280] pt-1">
              {String(currentIndex + 1).padStart(2, '0')} / {String(allCreatives.length).padStart(2, '0')} · Use ← → keys or ESC to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
