import React from 'react';
import { Briefcase, Building2, GraduationCap, Languages } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

const experienceItems = [
  {
    period: '2020 – Present · 6 Years',
    role: 'Graphic Designer',
    company: 'Ronak Group',
    bullets: [
      'Pharmaceutical packaging design reflecting brand identity, audience appeal, and regulatory requirements.',
      'End-to-end product design from new concepts to production artwork updates.',
      'Cosmetic packaging applying current trends with strong attention to detail and aesthetics.',
      'Marketing collateral including flyers, banners, danglers, and stationery with clear visual hierarchy.',
      'Print & digital design adaptation maintaining consistent brand guidelines across formats.',
      'Video editing and motion content using Adobe Premiere Pro and After Effects.',
      'AI content creation (images and videos) using tools such as ChatGPT and Google Gemini.',
      'Social media creatives that build brand presence and audience engagement.',
    ],
  },
  {
    period: '2016 – 2020 · 4 Years',
    role: 'Graphic Designer',
    company: 'Office Beacon',
    bullets: [
      'Print-media, Logo Design, Redrawing & Vector Tracing: created new logos and accurately recreated/traced existing marks to meet client requirements.',
      'Client-focused delivery as part of a collaborative design team.',
    ],
  },
];

const educationItems = [
  {
    degree: "Bachelor's Degree",
    school: 'Sigma Institute of Engineering',
    meta: 'GTU · 2013 – 2016',
  },
  {
    degree: 'Diploma',
    school: 'Sigma Institute of Engineering',
    meta: 'GTU · 2010 – 2013',
  },
  {
    degree: '10th Standard (GSEB)',
    school: 'Silver Oak School',
    meta: '2010',
  },
];

const languageItems = [
  { name: 'English', level: 'Proficient' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'Gujarati', level: 'Fluent' },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="mesh-dark text-[#F8FAFC] pt-10 pb-14 md:pt-12 md:pb-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="08"
          eyebrow="Experience"
          title="10 Years of"
          italicAccent="Experience & Education."
          description="Hands-on experience across pharmaceutical packaging, cosmetic design, branding, motion graphics, and AI-powered creative production."
          dark
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Work Experience Timeline */}
          <div className="lg:col-span-8 space-y-5">
            {experienceItems.map((item) => (
              <div
                key={item.company}
                className="p-6 rounded-2xl glass-dark hover:border-[#38BDF8]/50 transition-colors space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono-meta text-xs text-[#38BDF8]">
                    <Briefcase className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1]">
                    <Building2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                    {item.company}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {item.role}, <span className="text-[#38BDF8]">{item.company}</span>
                </h3>
                <ul className="space-y-1.5 pt-1">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education & Languages */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-2xl glass-dark space-y-4">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <GraduationCap className="w-4 h-4" />
                <span className="font-mono-meta text-xs uppercase tracking-[0.14em]">
                  Education
                </span>
              </div>
              <div className="space-y-4">
                {educationItems.map((edu) => (
                  <div
                    key={edu.degree}
                    className="pb-3.5 border-b border-white/10 last:border-b-0 last:pb-0"
                  >
                    <h4 className="font-display text-base font-semibold text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-[#CBD5E1]">{edu.school}</p>
                    <p className="font-mono-meta text-[11px] text-[#38BDF8] mt-0.5">{edu.meta}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-dark space-y-4">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Languages className="w-4 h-4" />
                <span className="font-mono-meta text-xs uppercase tracking-[0.14em]">
                  Languages
                </span>
              </div>
              <div className="space-y-2.5">
                {languageItems.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between text-sm">
                    <span className="font-medium text-white">{lang.name}</span>
                    <span className="font-mono-meta text-[11px] text-[#94A3B8]">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
