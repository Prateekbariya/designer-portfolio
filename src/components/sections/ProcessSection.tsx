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
      className="mesh-dark text-[#F7F7F5] pt-8 pb-12 md:pt-10 md:pb-14 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="08"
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
                className="group relative rounded-2xl glass-dark hover:border-[#38BDF8]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Related step visual with smooth bottom-to-top dark fade */}
                <div className="relative h-44 w-full overflow-hidden shrink-0 bg-[#090D16]">
                  <img
                    src={`/process/step-${step.number}.jpg`}
                    alt={step.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 select-none"
                    draggable={false}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-[#0B0F1A]/35 to-transparent"
                  />
                  <div className="relative z-10 flex items-center justify-between p-4">
                    <span className="font-mono-meta text-xs font-semibold px-2.5 py-1 rounded-full bg-[#07090E]/75 backdrop-blur-md border border-white/15 text-[#38BDF8]">
                      {step.number}
                    </span>
                    <span className="w-9 h-9 rounded-xl border border-white/15 bg-[#07090E]/75 backdrop-blur-md group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] flex items-center justify-center text-[#38BDF8] transition-colors">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="p-6 pt-2 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#A3A8B4] mt-2 leading-relaxed">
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
