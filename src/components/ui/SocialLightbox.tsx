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
  const [slideIndex, setSlideIndex] = useState(0);
  useBodyScrollLock(Boolean(creative));

  useEffect(() => {
    setSlideIndex(0);
  }, [creative?.id]);

  const slides = creative?.slides ?? [];
  const hasSlides = slides.length > 1;
  const activeSlide = hasSlides ? slides[slideIndex] ?? slides[0] : null;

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
              key={`${creative.id}-${slideIndex}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-[#262A34] ${aspectClass[creative.aspect]}`}
            >
              <MockupPlate
                code={creative.code}
                title={activeSlide?.label ?? creative.title}
                subtitle={creative.platform}
                variant={creative.mockupVariant}
                discipline="social-media"
                imageSrc={activeSlide?.imageSrc ?? creative.imageSrc}
                dark={creative.mockupVariant === 'story-vertical' || creative.mockupVariant === 'banner-wide'}
              />

              {hasSlides && (
                <>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => (i - 1 + slides.length) % slides.length)}
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#07090E]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#38BDF8] hover:text-[#07090E] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#07090E]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#38BDF8] hover:text-[#07090E] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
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
              {activeSlide ? `${creative.title} — ${activeSlide.label}` : creative.title}
            </h3>
            <p className="text-sm text-[#A3A8B4]">{creative.caption}</p>
            {hasSlides && (
              <div className="flex items-center justify-center gap-1.5 pt-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.imageSrc}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Slide ${idx + 1}: ${s.label}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIndex ? 'w-6 bg-[#38BDF8]' : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            )}
            <p className="font-mono-meta text-[11px] text-[#6B7280] pt-1">
              {hasSlides
                ? `Slide ${slideIndex + 1} / ${slides.length} · `
                : ''}
              {String(currentIndex + 1).padStart(2, '0')} / {String(allCreatives.length).padStart(2, '0')} · Use ← → keys or ESC to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
