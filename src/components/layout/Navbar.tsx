import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Search } from 'lucide-react';
import { navItems, siteConfig } from '../../data/siteConfig';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

const sectionIds = navItems.map((i) => i.id);

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds, 180);
  useBodyScrollLock(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0F1115]/92 backdrop-blur-md border-b border-[#262A34] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-lg font-bold tracking-[-0.03em] text-white shrink-0"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span>{siteConfig.studioWordmark}</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-[#A3A8B4] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* CTA + Command Palette + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open quick search"
                className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#262A34] bg-[#161920]/90 hover:border-[#3B82F6] text-[#A3A8B4] hover:text-white text-[11px] font-mono-meta transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>⌘K</span>
              </button>
            )}
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium transition-colors shadow-lg shadow-[#2563EB]/25"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="xl:hidden w-10 h-10 rounded-full border border-[#262A34] bg-[#161920] text-white flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F1115]/98 backdrop-blur-xl xl:hidden flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                {siteConfig.studioWordmark}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full border border-[#262A34] text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto py-8" aria-label="Mobile navigation">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  className={`flex items-baseline gap-4 font-display text-2xl sm:text-3xl font-semibold transition-colors ${
                    activeId === item.id ? 'text-[#3B82F6]' : 'text-[#F7F7F5] hover:text-[#3B82F6]'
                  }`}
                >
                  <span className="font-mono-meta text-xs text-[#6B7280]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 rounded-full bg-[#2563EB] text-white font-medium text-center flex items-center justify-center gap-2"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
