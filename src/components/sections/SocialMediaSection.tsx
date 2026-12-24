import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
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

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? socialMediaCreatives
        : socialMediaCreatives.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="social-media" className="bg-[#F7F7F5] text-[#111318] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="05"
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
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          layoutGroupId="social-filter"
        />

        {/* Balanced Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.04 }}
              onClick={() => onSelectCreative(item, filtered)}
              className="group break-inside-avoid block w-full text-left rounded-2xl overflow-hidden bg-white border border-[#E2E4E9] hover:border-[#2563EB] transition-all shadow-sm hover:shadow-xl hover:shadow-black/5 cursor-pointer"
            >
              <div className={`relative w-full overflow-hidden ${masonryAspectClass[item.aspect]}`}>
                <MockupPlate
                  code={item.code}
                  title={item.title}
                  subtitle={item.platform}
                  variant={item.mockupVariant}
                  discipline="social-media"
                  imageSrc={item.imageSrc}
                  dark={item.mockupVariant === 'story-vertical' || item.mockupVariant === 'banner-wide'}
                />
                {/* Hover Fullscreen Hint */}
                <div className="absolute inset-0 bg-[#0F1115]/0 group-hover:bg-[#0F1115]/40 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#111318] text-xs font-medium shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Preview Full Design
                  </span>
                </div>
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
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
