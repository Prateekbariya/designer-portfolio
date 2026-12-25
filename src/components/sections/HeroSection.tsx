import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-[56vw] sm:min-h-[82vh] lg:min-h-screen bg-[#07090E] overflow-hidden flex items-end justify-center"
    >
      {/* Full-Bleed Exact Hero Image with Subtle Scroll Parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/hero-bg.jpg"
          alt="Bariya Pratik — Graphic Designer Hero"
          className="w-full h-full object-cover object-center select-none"
        />
      </motion.div>

      {/* Subtle bottom fade into next dark marquee band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07090E] to-transparent z-[1]"
      />

      {/* Minimal Scroll Indicator */}
      <div className="relative z-10 pb-5 sm:pb-7">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill font-mono-meta text-[10px] uppercase tracking-[0.18em] text-white/90 hover:text-[#38BDF8] hover:border-[#38BDF8] transition-colors"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3 h-3" />
          </motion.span>
        </a>
      </div>
    </section>
  );
};
