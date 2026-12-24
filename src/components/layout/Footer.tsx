import React from 'react';
import { ArrowUp } from 'lucide-react';
import { navItems, siteConfig } from '../../data/siteConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F1115] text-[#F7F7F5] border-t border-[#262A34]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-[#262A34]">
          <div className="max-w-lg">
            <div className="flex items-center gap-2 font-display text-xl font-bold mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
              {siteConfig.studioWordmark}
            </div>
            <p className="text-sm text-[#A3A8B4] leading-relaxed">
              {siteConfig.designerName} — {siteConfig.professionalTitle}. Specializing in
              Pharmaceutical, Nutraceutical, Cosmetic Packaging, Branding, and Social Media
              Creative Design.
            </p>
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#262A34] bg-[#161920] text-xs font-medium text-white hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors self-start md:self-auto"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 pt-8 text-xs text-[#6B7280]">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </div>
          <p className="font-mono-meta">
            © {new Date().getFullYear()} {siteConfig.designerName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
