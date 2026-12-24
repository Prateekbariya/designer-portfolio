import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MessageSquareText,
  Search,
  Lightbulb,
  PenTool,
  SlidersHorizontal,
  PackageCheck,
} from 'lucide-react';
import { processSteps } from '../../data/process';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap = {
  MessageSquareText,
  Search,
  Lightbulb,
  PenTool,
  SlidersHorizontal,
  PackageCheck,
};

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const railScaleX = useTransform(scrollYProgress, [0.15, 0.72], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="bg-[#0F1115] text-[#F7F7F5] py-24 md:py-32 surface-grain overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="07"
          eyebrow="My Design Process"
          title="From brief to"
          italicAccent="print-ready delivery."
          description="A clear, collaborative six-step workflow that keeps timelines predictable, feedback focused, and every final file production-accurate."
          dark
        />

        {/* Scroll-linked glowing progress rail */}
        <div className="relative h-1 rounded-full bg-[#262A34] mb-10 overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ scaleX: railScaleX }}
            className="h-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#3B82F6] shadow-[0_0_14px_rgba(59,130,246,0.9)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, idx) => {
            const Icon = iconMap[step.iconName];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group relative p-7 rounded-2xl border border-[#262A34] bg-[#161920]/90 hover:border-[#3B82F6] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-semibold text-[#2E3443] group-hover:text-[#3B82F6] transition-colors">
                    {step.number}
                  </span>
                  <span className="w-11 h-11 rounded-xl border border-[#262A34] bg-[#0F1115] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center text-[#3B82F6] transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#A3A8B4] mt-2.5 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
