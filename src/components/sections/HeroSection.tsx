import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MockupPlate } from '../ui/MockupPlate';

const heroPreviewItems = [
  {
    code: 'PH-01',
    title: 'CardioGuard RX Line',
    subtitle: 'Pharmaceutical Packaging',
    variant: 'carton-box' as const,
    discipline: 'pharmaceutical' as const,
    href: '#pharmaceutical',
  },
  {
    code: 'CS-03',
    title: 'Aura Serum 10%',
    subtitle: 'Luxury Skincare Label',
    variant: 'dropper-bottle' as const,
    discipline: 'cosmetics' as const,
    href: '#cosmetics',
  },
  {
    code: 'NT-02',
    title: 'PeakForm Whey',
    subtitle: 'Nutraceutical Tub',
    variant: 'protein-tub' as const,
    discipline: 'nutraceutical' as const,
    href: '#nutraceutical',
  },
  {
    code: 'SM-02',
    title: '5-Slide Carousel',
    subtitle: 'Social Media Creative',
    variant: 'ig-carousel' as const,
    discipline: 'social-media' as const,
    href: '#social-media',
  },
];

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0F1115] text-[#F7F7F5] surface-grain flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle architectural accent glow */}
      <div
        className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#2563EB]/12 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#262A34] bg-[#161920]/90"
            >
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" />
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#A3A8B4]">
                {siteConfig.designerName} · {siteConfig.professionalTitle}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl xl:text-[64px] font-semibold tracking-[-0.035em] leading-[1.03] text-white"
            >
              {siteConfig.heroHeadline.replace('Stand Out.', '')}
              <span className="font-serif-editorial italic font-normal text-[#3B82F6]">
                Stand Out.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#C4C9D4] leading-relaxed max-w-xl"
            >
              {siteConfig.heroSubtext}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm text-[#8B92A2] leading-relaxed max-w-lg"
            >
              {siteConfig.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-all shadow-lg shadow-[#2563EB]/20"
              >
                View My Work
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#343A47] bg-[#161920] hover:bg-white hover:text-[#111318] text-white text-sm font-medium transition-all"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Discipline micro-strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-[#262A34] font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#7D8494]"
            >
              <span>Pharmaceutical</span>
              <span>Nutraceutical</span>
              <span>Cosmetics</span>
              <span>Social Media</span>
              <span>Branding</span>
            </motion.div>
          </div>

          {/* Right Preview Showcase Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {heroPreviewItems.map((item, idx) => (
                <motion.a
                  key={item.code}
                  href={item.href}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.18 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative rounded-2xl overflow-hidden border border-[#262A34] bg-[#161920] transition-transform duration-500 hover:-translate-y-1 ${
                    idx === 1 || idx === 3 ? 'translate-y-4 sm:translate-y-7' : ''
                  }`}
                >
                  <div className="aspect-[4/3]">
                    <MockupPlate
                      code={item.code}
                      title={item.title}
                      subtitle={item.subtitle}
                      variant={item.variant}
                      discipline={item.discipline}
                      compact
                    />
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#161920] border-t border-[#262A34]">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white truncate">{item.title}</p>
                      <p className="font-mono-meta text-[9px] text-[#7D8494] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
