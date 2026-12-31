import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Mail, Globe } from 'lucide-react';
import { navItems, siteConfig } from '../../data/siteConfig';
import { BrandLogo } from '../ui/BrandLogo';
import type { SocialTarget } from '../ui/SocialGateModal';

interface FooterProps {
  onOpenPrivacy: (tab: 'notice' | 'preferences') => void;
  onSocialClick: (target: SocialTarget, e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onSocialClick }) => {
  const { socialLinks, emailPlaceholder } = siteConfig.contact;

  return (
    <footer className="bg-[#07090E] text-[#F7F7F5] border-t border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 pt-14 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-10 border-b border-white/10">
          <div className="max-w-lg space-y-5">
            <BrandLogo showTagline />
            <p className="text-sm text-[#A3A8B4] leading-relaxed">
              {siteConfig.designerName} — {siteConfig.professionalTitle}. Specializing in
              Pharmaceutical, Nutraceutical, Cosmetic Packaging, Branding, and Social Media
              Creative Design.
            </p>

            {/* Clean Social Media Icons Row */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    onSocialClick({ platform: 'Facebook', url: socialLinks.facebook }, e)
                  }
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[#2563EB] hover:border-[#2563EB] text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
              )}
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    onSocialClick({ platform: 'Instagram', url: socialLinks.instagram }, e)
                  }
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[#2563EB] hover:border-[#2563EB] text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              )}
              {socialLinks.behance && (
                <a
                  href={socialLinks.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    onSocialClick({ platform: 'Behance', url: socialLinks.behance }, e)
                  }
                  aria-label="Behance"
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[#2563EB] hover:border-[#2563EB] text-white flex items-center justify-center transition-colors"
                >
                  <Globe className="w-4 h-4" />
                </a>
              )}
              <a
                href="https://www.youtube.com/@mastercreativedesigner?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  onSocialClick(
                    {
                      platform: 'YouTube',
                      url: 'https://www.youtube.com/@mastercreativedesigner?sub_confirmation=1',
                    },
                    e
                  )
                }
                aria-label="YouTube — Master Creative Designer"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[#EF4444] hover:border-[#EF4444] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
                </svg>
              </a>
              {emailPlaceholder && (
                <a
                  href={`mailto:${emailPlaceholder}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-[#2563EB] hover:border-[#2563EB] text-white flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-white hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors self-start md:self-auto"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Giant Rotating / Marquee Brand Wordmark */}
      <div className="relative w-full py-8 border-b border-white/10 overflow-hidden select-none">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          className="flex items-center whitespace-nowrap w-max"
        >
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <img
                src="/mcd-cube.png"
                alt="Master Creative Designer Logo"
                className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-contain shrink-0"
              />
              <span className="font-display text-6xl sm:text-8xl lg:text-[120px] font-extrabold tracking-[-0.03em] leading-none text-white uppercase">
                MASTER CREATIVE DESIGNER
              </span>
              <span className="text-[#38BDF8] text-5xl sm:text-6xl lg:text-7xl font-light">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-6 flex flex-wrap items-center justify-between gap-6 text-xs text-[#94A3B8]">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="hover:text-white transition-colors">
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenPrivacy('notice')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Privacy Notice
          </button>
          <button
            type="button"
            onClick={() => onOpenPrivacy('preferences')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Cookie Settings
          </button>
        </div>
        <p className="font-mono-meta">
          © {new Date().getFullYear()} {siteConfig.designerName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
