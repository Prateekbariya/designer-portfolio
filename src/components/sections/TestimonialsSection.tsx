import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import { SectionHeader } from '../ui/SectionHeader';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="mesh-dark text-[#F8FAFC] pt-8 pb-14 md:pt-12 md:pb-16 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="09"
          eyebrow="Client Testimonials"
          title="What clients"
          italicAccent="say."
          description="Feedback from brands across pharmaceutical, nutraceutical, cosmetic, FMCG, and digital design projects. (Editable placeholders — replace with real reviews anytime.)"
          dark
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative p-7 rounded-2xl glass-dark hover:border-[#38BDF8]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl border border-white/15 bg-[#07090E]/75 flex items-center justify-center text-[#38BDF8]">
                  <Quote className="w-4 h-4" />
                </span>
                <div className="flex items-center gap-0.5 text-[#FBBF24]" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-[#E2E8F0] leading-relaxed italic">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-white truncate">
                    {item.clientName}
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-0.5 truncate">
                    {item.roleCompany}
                  </p>
                </div>
                <span className="shrink-0 font-mono-meta text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-white/8 border border-white/15 text-[#38BDF8]">
                  {item.projectType}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
