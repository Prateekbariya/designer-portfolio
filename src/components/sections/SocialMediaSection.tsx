import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { SocialCreativeItem } from '../../types/portfolio';
import {
  socialMediaCategories,
  socialMediaCreatives,
} from '../../data/socialMedia';
import { SectionHeader } from '../ui/SectionHeader';
import { FilterBar } from '../ui/FilterBar';
import { MockupPlate } from '../ui/MockupPlate';

interface SocialMediaSectionProps {
  onSelectCreative: (creative: SocialCreativeItem, list: SocialCreativeItem[]) => void;
}

const masonryAspectClass: Record<SocialCreativeItem['aspect'], string> = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  story: 'aspect-[9/14]',
  landscape: 'aspect-[16/10]',
};

export const SocialMediaSection: React.FC<SocialMediaSectionProps> = ({
  onSelectCreative,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});

  const stepSlide = (
    e: React.MouseEvent,
    itemId: string,
    total: number,
    delta: number
  ) => {
    e.stopPropagation();
    setSlideMap((prev) => {
      const current = prev[itemId] ?? 0;
      return { ...prev, [itemId]: (current + delta + total) % total };
    });
  };

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? socialMediaCreatives
        : socialMediaCreatives.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="social-media" className="mesh-light text-[#111318] pt-8 pb-12 md:pt-10 md:pb-14">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="06"
          eyebrow="Social Media Creative Portfolio"
          title="Scroll-stopping feeds &"
          italicAccent="campaign art."
          description="Instagram posts, multi-slide carousels, festive greetings, pharma/nutra/cosmetic promotional posts, stories, and high-converting digital ad banners. Click any creative to open the full-screen preview."
          rightSlot={
            <span className="font-mono-meta text-xs px-3.5 py-1.5 rounded-full bg-white border border-[#E2E4E9] text-[#525866]">
              {filtered.length} {filtered.length === 1 ? 'Creative' : 'Creatives'}
            </span>
          }
        />

        <FilterBar
          categories={socialMediaCategories}
          items={socialMediaCreatives}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          layoutGroupId="social-filter"
        />

        {/* Balanced Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, idx) => {
            const hasSlides = Boolean(item.slides && item.slides.length > 1);
            const currentSlide = hasSlides ? (slideMap[item.id] ?? 0) : 0;
            const displaySrc = hasSlides ? item.slides![currentSlide] : item.imageSrc;

            return (
              <motion.div
                key={item.id}
                role="button"
                tabIndex={0}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.04 }}
                onClick={() => onSelectCreative(item, filtered)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCreative(item, filtered);
                  }
                }}
                className="group break-inside-avoid block w-full text-left rounded-2xl overflow-hidden glass-light hover:border-[#2563EB] transition-all cursor-pointer"
              >
                <div className={`relative w-full overflow-hidden ${masonryAspectClass[item.aspect]}`}>
                  <MockupPlate
                    code={item.code}
                    title={item.title}
                    subtitle={item.platform}
                    variant={item.mockupVariant}
                    discipline="social-media"
                    imageSrc={displaySrc}
                    dark={item.mockupVariant === 'story-vertical' || item.mockupVariant === 'banner-wide'}
                  />
                  {/* Hover Fullscreen Hint */}
                  <div className="pointer-events-none absolute inset-0 bg-[#0F1115]/0 group-hover:bg-[#0F1115]/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#111318] text-xs font-medium shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5" />
                      Preview Full Design
                    </span>
                  </div>

                  {/* Inline Carousel Prev / Next Arrows & Counter */}
                  {hasSlides && (
                    <>
                      <span className="pointer-events-none absolute top-3 right-3 z-20 font-mono-meta text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#07090E]/80 backdrop-blur-md text-white border border-white/15">
                        {currentSlide + 1} / {item.slides!.length}
                      </span>
                      {currentSlide > 0 && (
                        <button
                          type="button"
                          onClick={(e) => stepSlide(e, item.id, item.slides!.length, -1)}
                          aria-label="Previous slide"
                          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#07090E]/75 backdrop-blur-md border border-white/20 text-white hover:bg-[#2563EB] hover:border-[#2563EB] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      )}
                      {currentSlide < item.slides!.length - 1 && (
                        <button
                          type="button"
                          onClick={(e) => stepSlide(e, item.id, item.slides!.length, 1)}
                          aria-label="Next slide"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#07090E]/75 backdrop-blur-md border border-white/20 text-white hover:bg-[#2563EB] hover:border-[#2563EB] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </>
                  )}
                </div>

                <div className="p-4 flex items-start justify-between gap-3 border-t border-[#ECECE8]">
                  <div className="min-w-0">
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#2563EB] block truncate">
                      {item.category}
                    </span>
                    <h3 className="font-display font-semibold text-base text-[#111318] mt-0.5 truncate">
                      {item.title}
                    </h3>
                  </div>
                  <span className="font-mono-meta text-[10px] text-[#646B7A] shrink-0 pt-1">
                    {item.formatLabel.split(' ')[0]}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
