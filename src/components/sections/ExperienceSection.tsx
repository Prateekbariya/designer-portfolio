import React from 'react';
import { Briefcase, Building2, Award } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

const experienceItems = [
  {
    period: '[Year – Present]',
    role: 'Graphic Designer & Visual Brand Specialist',
    company: '[Company / Studio Name Placeholder]',
    summary:
      'Leading packaging, product labeling, brand identity, and social media creative campaigns across Pharma, Nutraceuticals, Homecare, FMCG, and Personal Care.',
  },
  {
    period: '[Year – Year]',
    role: 'Packaging & Print Designer',
    company: '[Previous Company Placeholder]',
    summary:
      'Created print-ready carton boxes, syrup & supplement labels, brochures, catalogues, and promotional visual aids.',
  },
];

const achievementItems = [
  {
    title: 'Multi-Industry Packaging Systems',
    detail: 'Consistent design execution across Pharma, Nutraceuticals, Homecare, FMCG & Personal Care.',
  },
  {
    title: 'Print-Ready Production Accuracy',
    detail: 'CMYK dielines, embossing, foil stamping, and Spot UV artwork prepared for commercial printing.',
  },
  {
    title: 'Digital & Social Campaign Consistency',
    detail: 'Translating physical product identities into scroll-stopping social media posts, carousels, and ads.',
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="mesh-dark text-[#F8FAFC] pt-10 pb-14 md:pt-12 md:pb-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Work Experience,"
          italicAccent="Companies & Achievements."
          description="Editable career timeline and key highlights — replace bracketed placeholders with your actual company names and dates."
          dark
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Timeline */}
          <div className="lg:col-span-7 space-y-4">
            {experienceItems.map((item) => (
              <div
                key={item.role}
                className="p-6 rounded-2xl glass-dark hover:border-[#38BDF8]/50 transition-colors space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono-meta text-xs text-[#38BDF8]">
                    <Briefcase className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <Building2 className="w-3.5 h-3.5" />
                    {item.company}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{item.role}</h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="lg:col-span-5 p-6 rounded-2xl glass-dark space-y-5">
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Award className="w-4 h-4" />
              <span className="font-mono-meta text-xs uppercase tracking-[0.14em]">
                Key Achievements
              </span>
            </div>
            <div className="space-y-4">
              {achievementItems.map((ach, idx) => (
                <div key={ach.title} className="pb-4 border-b border-white/10 last:border-b-0 last:pb-0">
                  <span className="font-mono-meta text-[10px] text-[#38BDF8]">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display text-base font-semibold text-white mt-0.5">
                    {ach.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">
                    {ach.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
