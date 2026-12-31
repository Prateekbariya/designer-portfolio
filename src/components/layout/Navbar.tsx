import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Download, Search, ChevronDown } from 'lucide-react';
import { navItems } from '../../data/siteConfig';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { BrandLogo } from '../ui/BrandLogo';
import { trackEvent } from '../../services/analyticsService';
import type { SocialTarget } from '../ui/SocialGateModal';

const sectionIds = navItems.map((i) => i.id);

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  onSocialClick?: (target: SocialTarget, e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette, onSocialClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [nearTop, setNearTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('portfolio');
  const closeTimerRef = useRef<number | null>(null);
  const activeId = useScrollSpy(sectionIds, 180);
  useBodyScrollLock(mobileOpen);

  const handleDropdownEnter = (id: string) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(id);
  };

  const handleDropdownLeave = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
      closeTimerRef.current = null;
    }, 260);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      setNavVisible(y < 80);
    };
    const onMouseMove = (e: MouseEvent) => {
      setNearTop(e.clientY <= 88);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const showHeader = navVisible || nearTop || mobileOpen || openDropdown !== null;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showHeader ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <div
          className={`pointer-events-auto max-w-[1400px] mx-auto px-4 sm:px-5 py-2.5 rounded-full flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'glass-dark-strong' : 'glass-dark'
          }`}
        >
          {/* Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = '/';
            }}
            className="shrink-0"
            aria-label="Master Creative Designer Home"
          >
            <BrandLogo compact />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.id;

              if (!hasChildren) {
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive ? 'text-white' : 'text-[#A3B0C6] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/14 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(item.id)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                    }
                    aria-expanded={isOpen}
                    className={`relative inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive || isOpen ? 'text-white' : 'text-[#A3B0C6] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/14 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    <ChevronDown
                      className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        onMouseEnter={() => handleDropdownEnter(item.id)}
                        onMouseLeave={handleDropdownLeave}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[320px] z-50"
                      >
                        <div className="rounded-2xl glass-dark-strong border border-white/15 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                          {item.children?.map((sub, subIdx) => (
                            <a
                              key={sub.id}
                              href={`#${sub.id}`}
                              onClick={() => setOpenDropdown(null)}
                              className="group flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                            >
                              <span className="font-mono-meta text-[10px] text-[#38BDF8] mt-0.5 shrink-0">
                                {String(subIdx + 1).padStart(2, '0')}
                              </span>
                              <span className="flex-1 min-w-0">
                                <span className="block text-xs font-semibold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                                  {sub.label}
                                </span>
                                <span className="block text-[11px] text-[#94A3B8] mt-0.5 leading-snug truncate">
                                  {sub.note}
                                </span>
                              </span>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* CTA + YouTube Quick Link + Command Palette + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://www.youtube.com/@mastercreativedesigner?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                onSocialClick?.(
                  {
                    platform: 'YouTube',
                    url: 'https://www.youtube.com/@mastercreativedesigner?sub_confirmation=1',
                  },
                  e
                )
              }
              aria-label="YouTube — Master Creative Designer"
              title="YouTube Channel"
              className="hidden sm:inline-flex w-9 h-9 rounded-full glass-pill hover:border-[#EF4444] hover:text-[#EF4444] text-[#CBD5E1] items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
              </svg>
            </a>
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open quick search"
                className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill hover:border-[#38BDF8] text-[#CBD5E1] hover:text-white text-[11px] font-mono-meta transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>⌘K</span>
              </button>
            )}
            <a
              href="/Pratik-Resume-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('cv_download', 'Navbar Desktop')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white text-xs font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.45)]"
            >
              <Download className="w-3.5 h-3.5" />
              Download CV
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="xl:hidden w-9 h-9 rounded-full glass-pill text-white flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 glass-dark-strong xl:hidden flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full glass-pill text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto py-8 overflow-y-auto" aria-label="Mobile navigation">
              {navItems.map((item, idx) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.id;
                return (
                  <div key={item.id}>
                    <div className="flex items-center justify-between gap-2">
                      <motion.a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        className={`flex items-baseline gap-4 font-display text-2xl sm:text-3xl font-semibold transition-colors ${
                          activeId === item.id ? 'text-[#38BDF8]' : 'text-[#F8FAFC] hover:text-[#38BDF8]'
                        }`}
                      >
                        <span className="font-mono-meta text-xs text-[#64748B]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {item.label}
                      </motion.a>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(isExpanded ? null : item.id)}
                          aria-label={`Toggle ${item.label} sub-menu`}
                          className="w-9 h-9 rounded-full glass-pill flex items-center justify-center text-white/80 cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-[#38BDF8]' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {hasChildren && isExpanded && (
                      <div className="mt-2 ml-9 pl-3 border-l border-white/15 flex flex-col gap-2">
                        {item.children?.map((sub) => (
                          <a
                            key={sub.id}
                            href={`#${sub.id}`}
                            onClick={() => setMobileOpen(false)}
                            className="text-sm text-[#CBD5E1] hover:text-[#38BDF8] py-0.5 transition-colors"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <a
              href="/Pratik-Resume-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent('cv_download', 'Navbar Mobile');
                setMobileOpen(false);
              }}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white font-medium text-center flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(37,99,235,0.45)]"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
