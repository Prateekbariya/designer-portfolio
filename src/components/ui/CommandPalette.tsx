import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ArrowUpRight, Compass, Layers, Sparkles, X } from 'lucide-react';
import type { ProjectItem, SocialCreativeItem } from '../../types/portfolio';
import { navItems } from '../../data/siteConfig';
import { pharmaceuticalProjects } from '../../data/pharmaceutical';
import { nutraceuticalProjects } from '../../data/nutraceutical';
import { cosmeticProjects } from '../../data/cosmetics';
import { brandingProjects } from '../../data/branding';
import { socialMediaCreatives } from '../../data/socialMedia';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (project: ProjectItem, list: ProjectItem[]) => void;
  onOpenCreative: (creative: SocialCreativeItem, list: SocialCreativeItem[]) => void;
}

const allProjectsByDiscipline = [
  { items: pharmaceuticalProjects, label: 'Pharmaceutical' },
  { items: nutraceuticalProjects, label: 'Nutraceutical' },
  { items: cosmeticProjects, label: 'Cosmetics' },
  { items: brandingProjects, label: 'Branding' },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onOpenProject,
  onOpenCreative,
}) => {
  const [query, setQuery] = useState('');
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const matchedSections = useMemo(
    () =>
      navItems.filter(
        (item) => !q || item.label.toLowerCase().includes(q) || item.id.toLowerCase().includes(q)
      ),
    [q]
  );

  const matchedProjects = useMemo(() => {
    const out: Array<{ project: ProjectItem; list: ProjectItem[]; label: string }> = [];
    for (const group of allProjectsByDiscipline) {
      for (const p of group.items) {
        if (
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          group.label.toLowerCase().includes(q)
        ) {
          out.push({ project: p, list: group.items, label: group.label });
        }
      }
    }
    return q ? out.slice(0, 10) : out.slice(0, 6);
  }, [q]);

  const matchedSocial = useMemo(() => {
    const filtered = socialMediaCreatives.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
    return q ? filtered.slice(0, 6) : filtered.slice(0, 4);
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-[#080A0F]/80 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl overflow-hidden bg-[#12151C] border border-[#2A303E] shadow-2xl text-[#F7F7F5]"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#262A34]">
              <Search className="w-4 h-4 text-[#3B82F6] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, packaging, social creatives, or codes (e.g. PH-01)..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-[#7D8494] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="w-7 h-7 rounded-full border border-[#2A303E] flex items-center justify-center text-[#A3A8B4] hover:text-white hover:border-[#3B82F6] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {matchedSections.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-3 pb-2 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#7D8494]">
                    <Compass className="w-3 h-3" />
                    Jump to Section
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {matchedSections.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={onClose}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#1E232E] text-sm text-[#E5E7EB] hover:text-white transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {matchedProjects.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-3 pb-2 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#7D8494]">
                    <Layers className="w-3 h-3" />
                    Packaging &amp; Branding Projects
                  </div>
                  <div className="space-y-1">
                    {matchedProjects.map(({ project, list, label }) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenProject(project, list);
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1E232E] text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono-meta text-[10px] px-2 py-0.5 rounded bg-[#2563EB]/20 text-[#60A5FA] shrink-0">
                            {project.code}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {project.title}
                            </p>
                            <p className="text-[11px] text-[#8B92A2] truncate">
                              {label} · {project.category}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#7D8494] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedSocial.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-3 pb-2 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#7D8494]">
                    <Sparkles className="w-3 h-3" />
                    Social Media Creatives
                  </div>
                  <div className="space-y-1">
                    {matchedSocial.map((creative) => (
                      <button
                        key={creative.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenCreative(creative, socialMediaCreatives);
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1E232E] text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono-meta text-[10px] px-2 py-0.5 rounded bg-white/10 text-[#D4D8E1] shrink-0">
                            {creative.code}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {creative.title}
                            </p>
                            <p className="text-[11px] text-[#8B92A2] truncate">
                              {creative.category}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#7D8494] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedSections.length === 0 &&
                matchedProjects.length === 0 &&
                matchedSocial.length === 0 && (
                  <p className="py-10 text-center text-sm text-[#8B92A2]">
                    No matches found for &ldquo;{query}&rdquo;.
                  </p>
                )}
            </div>

            <div className="flex items-center justify-between px-5 py-3 border-t border-[#262A34] bg-[#0D0F14] font-mono-meta text-[10px] text-[#7D8494]">
              <span>Quick navigation &amp; live project finder</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
