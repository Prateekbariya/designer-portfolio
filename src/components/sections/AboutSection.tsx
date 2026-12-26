import React from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles, Compass, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { skillGroups } from '../../data/skills';
import { SectionHeader } from '../ui/SectionHeader';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="mesh-light text-[#111318] pt-8 pb-12 md:pt-10 md:pb-14">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Design clarity meets"
          italicAccent="brand craft."
          description={siteConfig.about.intro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#ECECE8] border border-[#E2E4E9] flex flex-col items-center justify-center p-8 text-center">
              {siteConfig.about.portraitSrc ? (
                <img
                  src={siteConfig.about.portraitSrc}
                  alt={siteConfig.designerName}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-full h-full object-cover object-top absolute inset-0 select-none pointer-events-none"
                />
              ) : (
                <>
                  <div className="w-20 h-20 rounded-full bg-white border border-[#E2E4E9] flex items-center justify-center mb-5 shadow-sm">
                    <User className="w-8 h-8 text-[#525866]" />
                  </div>
                  <p className="font-display font-semibold text-lg text-[#111318]">
                    {siteConfig.designerName}
                  </p>
                  <p className="text-xs text-[#525866] mt-1">{siteConfig.professionalTitle}</p>
                  <span className="mt-5 font-mono-meta text-[10px] uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-white border border-[#E2E4E9] text-[#525866]">
                    Portrait Placeholder · 4:5
                  </span>
                </>
              )}
            </div>

            {/* Calligraphy Signature under Portrait */}
            <div className="mt-5 text-center px-2">
              <p
                style={{ fontFamily: "'Satisfy', cursive" }}
                className="text-4xl sm:text-[42px] text-[#111318] leading-tight select-none -rotate-2 inline-block"
              >
                {siteConfig.designerName}
              </p>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#2563EB] mt-1.5">
                {siteConfig.professionalTitle}
              </p>
            </div>

            <div className="mt-4 p-4 rounded-2xl glass-light flex items-center justify-between gap-3">
              <div>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block">
                  Experience
                </span>
                <span className="font-display font-semibold text-base text-[#111318]">
                  {siteConfig.about.yearsExperience}
                </span>
              </div>
              <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#EEF2F7] text-[#2563EB] text-right">
                {siteConfig.about.availability}
              </span>
            </div>
          </motion.div>

          {/* Details & Skills */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl glass-light md:col-span-2">
                <div className="flex items-center gap-2.5 text-[#2563EB] mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em]">
                    Industry Expertise
                  </span>
                </div>
                <p className="text-base text-[#111318] leading-relaxed font-medium">
                  {siteConfig.about.industryExpertise}
                </p>
              </div>

              <div className="p-6 rounded-2xl glass-light">
                <div className="flex items-center gap-2.5 text-[#2563EB] mb-3">
                  <Compass className="w-4 h-4" />
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em]">
                    Design Philosophy
                  </span>
                </div>
                <p className="text-sm text-[#525866] leading-relaxed">
                  {siteConfig.about.philosophy}
                </p>
              </div>

              <div className="p-6 rounded-2xl glass-light">
                <div className="flex items-center gap-2.5 text-[#2563EB] mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em]">
                    Creative Approach
                  </span>
                </div>
                <p className="text-sm text-[#525866] leading-relaxed">
                  {siteConfig.about.creativeApproach}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-5 pt-2">
              {skillGroups.map((group) => (
                <div
                  key={group.group}
                  className="p-6 rounded-2xl glass-light"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
                    <h3 className="font-display text-lg font-semibold text-[#111318]">
                      {group.group}
                    </h3>
                    <span className="text-xs text-[#525866]">{group.description}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 rounded-full bg-[#F7F7F5] border border-[#E2E4E9] text-sm font-medium text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
