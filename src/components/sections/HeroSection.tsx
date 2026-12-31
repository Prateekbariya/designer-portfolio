import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { trackEvent } from '../../services/analyticsService';

const highlights = [
  {
    target: 5,
    pad: 2,
    suffix: '+',
    label: 'Industries',
    note: 'Pharma, Nutraceuticals, Homecare, FMCG & Personal Care.',
  },
  {
    target: 70,
    pad: 2,
    suffix: '+',
    label: 'Projects Completed',
    note: 'Creative designs and visual communication projects.',
  },
  {
    target: 10,
    pad: 2,
    suffix: '+',
    label: 'Years of Experience',
    note: '6 yrs · Ronak Group (Packaging & Branding)\n4 yrs · Office Beacon (Print, Logo & Tracing)',
  },
  {
    target: 12,
    pad: 2,
    suffix: '+',
    label: 'Design Expertise',
    note: 'Branding, Packaging, Print, Digital, Social Media, AI Image & Video Generation, Reels, Instagram, YouTube, Facebook & Pinterest Handling.',
  },
];

const AnimatedCounter: React.FC<{ target: number; pad?: number; suffix?: string }> = ({
  target,
  pad = 2,
  suffix = '',
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const duration = 1400;
    const delay = 1550;
    const startTimer = window.setTimeout(() => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <>
      {String(count).padStart(pad, '0')}
      {suffix}
    </>
  );
};

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{ fontFamily: "'Poppins', sans-serif" }}
      className="relative w-full min-h-[100svh] bg-[#07090E] text-white flex flex-col justify-between overflow-hidden pt-24 pb-10 px-6 md:px-12 lg:px-20"
    >
      {/* Clean Desk Background Photo */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/hero-bg.jpg"
          alt="Master Creative Designer — Packaging Designer in Vadodara workspace"
          className="w-full h-full object-cover object-center select-none"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090E]/88 via-[#07090E]/55 to-[#07090E]/20 z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090E] to-transparent z-[1]"
      />

      {/* Main Intro & Hero Heading */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full my-auto py-8">
        <div className="max-w-3xl space-y-5">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-xs sm:text-sm uppercase tracking-[0.18em] text-[#38BDF8] font-semibold">
            Creative Graphic Designer
          </p>

          <p className="text-xl sm:text-2xl lg:text-3xl text-white/95 font-semibold tracking-[-0.01em]">
            Hello, I&apos;m <span className="text-[#38BDF8]">{siteConfig.designerName}</span>
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.025em] leading-[1.06] text-white">
            Designing Ideas Into{' '}
            <span className="text-[#00A8E8]">Visual Impact.</span>
          </h1>

          <p className="text-sm sm:text-lg text-white/80 font-light max-w-2xl leading-relaxed">
            Packaging Designer in Vadodara, Gujarat. Creative Minds. Strategic Designs. Powerful
            Brands — specialized in Pharma, Nutraceuticals, Homecare, FMCG, and Personal Care.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <MagneticButton>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#00A8E8] hover:bg-[#2563EB] text-white text-sm sm:text-base font-semibold transition-colors shadow-[0_0_24px_rgba(0,168,232,0.4)]"
              >
                Explore My Work
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#07090E] hover:bg-[#38BDF8] hover:text-[#07090E] text-sm sm:text-base font-semibold transition-colors"
              >
                Get Free Quote
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="/Pratik-Resume-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cv_download', 'Hero CTA')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/60 text-white hover:bg-white/10 text-sm sm:text-base font-medium transition-colors"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </MagneticButton>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-white/75 pt-1">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
              Available for New Projects
            </span>
            <span>Print-Ready CMYK &amp; Dielines</span>
            <span>24h Response · Vadodara &amp; Worldwide</span>
          </div>
        </div>

        {/* 4 Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl glass-dark hover:border-[#38BDF8]/60 transition-colors"
            >
              <p className="text-3xl font-bold text-[#38BDF8] tabular-nums">
                <AnimatedCounter target={item.target} pad={item.pad} suffix={item.suffix} />
              </p>
              <p className="text-sm font-semibold text-white mt-1">{item.label}</p>
              <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed whitespace-pre-line">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
