import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Quote, Star } from 'lucide-react';
import { GOOGLE_REVIEW_URL, testimonials } from '../../data/testimonials';
import { siteConfig } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';

const GoogleMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="mesh-dark text-[#F8FAFC] pt-8 pb-14 md:pt-12 md:pb-16 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Client Testimonials"
          title="What clients"
          italicAccent="say."
          description="Verified 5-star Google reviews from clients who worked with Master Creative Designer."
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
                <div
                  className="flex items-center gap-0.5 text-[#FBBF24]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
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
                  <p className="text-xs text-[#94A3B8] mt-0.5 truncate">{item.meta}</p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1.5 font-mono-meta text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-white/8 border border-white/15 text-[#E2E8F0]">
                  <GoogleMark className="w-3 h-3" />
                  {item.source}
                </span>
              </div>
            </motion.article>
          ))}

          {/* 3rd Card: Direct Google Review CTA */}
          <motion.a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="group relative p-7 rounded-2xl border border-dashed border-[#38BDF8]/40 bg-[#2563EB]/[0.07] hover:bg-[#2563EB]/[0.14] hover:border-[#38BDF8] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl border border-white/15 bg-white flex items-center justify-center shadow-sm">
                <GoogleMark className="w-5 h-5" />
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono-meta text-[#FBBF24]">
                5.0
                <Star className="w-3.5 h-3.5 fill-current" />
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-lg font-semibold text-white">
                Worked with Master Creative Designer?
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                Share your experience on Google and help others discover our packaging &amp;
                branding work in Vadodara.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-[#38BDF8] group-hover:text-white transition-colors">
              <span>Write a Review on Google</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.a>
        </div>

        {/* High-Conversion CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 p-6 sm:p-8 rounded-3xl border border-[#38BDF8]/30 bg-gradient-to-r from-[#2563EB]/20 via-[#0C1220] to-[#38BDF8]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
              Ready to Launch Your Product?
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-[-0.02em]">
              Let&rsquo;s design packaging &amp; branding that sells.
            </h3>
            <p className="text-xs sm:text-sm text-[#CBD5E1]">
              Share your product details for a free consultation &amp; quote — Pharma,
              Nutraceutical, Cosmetic, FMCG, Branding &amp; Social Media.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(
                'Hi Pratik, I would like to get a quote for a packaging / branding project.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Quote
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#07090E] hover:bg-[#38BDF8] text-sm font-semibold transition-colors"
            >
              Send Project Brief
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
