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
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [creative?.id]);

  const slides = creative?.slides && creative.slides.length > 0 ? creative.slides : null;
  const activeSrc = slides ? slides[slideIndex] : creative?.imageSrc;

  useEffect(() => {
    if (!creative) return;
    const currentIndex = allCreatives.findIndex((c) => c.id === creative.id);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        if (slides && slideIndex < slides.length - 1) {
          setSlideIndex((prev) => prev + 1);
        } else if (allCreatives.length > 1) {
          onNavigate(allCreatives[(currentIndex + 1) % allCreatives.length]);
        }
      }
      if (e.key === 'ArrowLeft') {
        if (slides && slideIndex > 0) {
          setSlideIndex((prev) => prev - 1);
        } else if (allCreatives.length > 1) {
          onNavigate(allCreatives[(currentIndex - 1 + allCreatives.length) % allCreatives.length]);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [creative, allCreatives, onClose, onNavigate, slides, slideIndex]);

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
              onClick={() => {
                if (slides && slideIndex > 0) {
                  setSlideIndex((prev) => prev - 1);
                } else {
                  onNavigate(allCreatives[(currentIndex - 1 + allCreatives.length) % allCreatives.length]);
                }
              }}
              aria-label="Previous creative"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full border border-[#262A34] bg-[#161920] text-white flex items-center justify-center hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={`${creative.id}-${slideIndex}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-[#262A34] ${aspectClass[creative.aspect]}`}
            >
              <MockupPlate
                code={creative.code}
                title={creative.title}
                subtitle={creative.platform}
                variant={creative.mockupVariant}
                discipline="social-media"
                imageSrc={activeSrc}
                dark={creative.mockupVariant === 'story-vertical' || creative.mockupVariant === 'banner-wide'}
              />
            </motion.div>

            <button
              type="button"
              onClick={() => {
                if (slides && slideIndex < slides.length - 1) {
                  setSlideIndex((prev) => prev + 1);
                } else {
                  onNavigate(allCreatives[(currentIndex + 1) % allCreatives.length]);
                }
              }}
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
            {slides && (
              <div className="flex items-center justify-center gap-1.5 pt-1">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      slideIndex === idx ? 'w-6 bg-[#38BDF8]' : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            )}
            <p className="font-mono-meta text-[11px] text-[#6B7280] pt-1">
              {slides
                ? `Slide ${slideIndex + 1} / ${slides.length} · `
                : ''}
              Post {String(currentIndex + 1).padStart(2, '0')} / {String(allCreatives.length).padStart(2, '0')} · Use ← → keys or ESC to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
