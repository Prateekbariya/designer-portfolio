import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X, Layers, Box, Wrench } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { MockupPlate } from './MockupPlate';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  allProjects,
  onClose,
  onNavigate,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lens, setLens] = useState<{ active: boolean; x: number; y: number; pctX: number; pctY: number }>({
    active: false,
    x: 0,
    y: 0,
    pctX: 50,
    pctY: 50,
  });
  useBodyScrollLock(Boolean(project));

  useEffect(() => {
    setActiveSlide(0);
    setLens((prev) => ({ ...prev, active: false }));
  }, [project?.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setLens({ active: true, x, y, pctX, pctY });
  };

  useEffect(() => {
    if (!project) return;
    const currentIndex = allProjects.findIndex((p) => p.id === project.id);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && allProjects.length > 1) {
        onNavigate(allProjects[(currentIndex + 1) % allProjects.length]);
      }
      if (e.key === 'ArrowLeft' && allProjects.length > 1) {
        onNavigate(allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, allProjects, onClose, onNavigate]);

  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0 && allProjects.length > 1
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIndex >= 0 && allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  const slides =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project
        ? [{ label: 'Primary Mockup View', imageSrc: project.imageSrc, mockupVariant: project.mockupVariant }]
        : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B0D11]/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FFFFFF] text-[#111318] shadow-2xl border border-[#E2E4E9]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-[#E2E4E9]">
              <div className="flex items-center gap-3">
                <span className="font-mono-meta text-xs px-2.5 py-1 rounded-full bg-[#EEF2F7] text-[#2563EB]">
                  {project.code}
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#525866] truncate max-w-[200px] sm:max-w-none">
                  {project.category}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full border border-[#E2E4E9] flex items-center justify-center text-[#111318] hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Visual Showcase */}
              <div className="lg:col-span-7 space-y-4">
                <div
                  className={`relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E2E4E9] ${
                    slides[activeSlide]?.imageSrc ?? project.imageSrc ? 'cursor-zoom-in' : ''
                  }`}
                  onMouseMove={
                    slides[activeSlide]?.imageSrc ?? project.imageSrc ? handleMouseMove : undefined
                  }
                  onMouseLeave={() => setLens((prev) => ({ ...prev, active: false }))}
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <MockupPlate
                    code={project.code}
                    title={project.title}
                    subtitle={project.brand}
                    variant={slides[activeSlide]?.mockupVariant ?? project.mockupVariant}
                    discipline={project.discipline}
                    imageSrc={slides[activeSlide]?.imageSrc ?? project.imageSrc}
                    dark={project.discipline === 'cosmetics'}
                  />

                  {/* Circular Image Magnifier / Hover Zoom Lens */}
                  {(slides[activeSlide]?.imageSrc ?? project.imageSrc) && lens.active && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:block absolute w-[190px] h-[190px] rounded-full border-2 border-[#38BDF8] shadow-[0_0_28px_rgba(0,0,0,0.45),0_0_16px_rgba(56,189,248,0.45)] z-30"
                      style={{
                        left: `${lens.x - 95}px`,
                        top: `${lens.y - 95}px`,
                        backgroundImage: `url(${slides[activeSlide]?.imageSrc ?? project.imageSrc})`,
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '250% 250%',
                        backgroundPosition: `${lens.pctX}% ${lens.pctY}%`,
                      }}
                    />
                  )}
                </div>
                {slides.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.label}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                          activeSlide === idx
                            ? 'bg-[#111318] text-white border-[#111318]'
                            : 'bg-[#F7F7F5] text-[#525866] border-[#E2E4E9] hover:text-[#111318]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')} · {slide.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#525866] mb-1.5">
                      {project.brand} · {project.year}
                    </p>
                    <h3
                      id="project-modal-title"
                      className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-tight"
                    >
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                    {project.description}
                  </p>

                  {project.designConcept && (
                    <div className="p-4 rounded-2xl bg-[#F7F7F5] border border-[#E2E4E9]">
                      <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#2563EB] mb-1.5">
                        Design Concept
                      </p>
                      <p className="text-sm text-[#111318] leading-relaxed">
                        {project.designConcept}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3 text-sm pt-2 border-t border-[#E2E4E9]">
                    {project.packagingType && (
                      <div className="flex items-start gap-3">
                        <Box className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                        <div>
                          <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block">
                            Packaging Type
                          </span>
                          <span className="font-medium text-[#111318]">{project.packagingType}</span>
                        </div>
                      </div>
                    )}
                    {project.dimensions && (
                      <div className="flex items-start gap-3">
                        <Layers className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                        <div>
                          <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block">
                            Dimensions / Format
                          </span>
                          <span className="font-medium text-[#111318]">{project.dimensions}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <Wrench className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                      <div>
                        <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block">
                          Tools Used
                        </span>
                        <span className="font-medium text-[#111318]">{project.tools.join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E2E4E9]">
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block mb-2.5">
                      Deliverables
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-3 py-1 rounded-full bg-[#F7F7F5] border border-[#E2E4E9] text-[#111318]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Prev / Next Navigation */}
            {(prevProject || nextProject) && (
              <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F7F7F5] border-t border-[#E2E4E9]">
                {prevProject ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(prevProject)}
                    className="group flex items-center gap-2.5 text-left cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-full border border-[#E2E4E9] bg-white flex items-center justify-center group-hover:bg-[#111318] group-hover:text-white transition-colors">
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                    <span className="hidden sm:block">
                      <span className="font-mono-meta text-[10px] uppercase text-[#525866] block">
                        Previous
                      </span>
                      <span className="text-sm font-medium text-[#111318]">{prevProject.title}</span>
                    </span>
                  </button>
                ) : (
                  <span />
                )}

                <span className="font-mono-meta text-xs text-[#525866]">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}
                </span>

                {nextProject ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(nextProject)}
                    className="group flex items-center gap-2.5 text-right cursor-pointer"
                  >
                    <span className="hidden sm:block">
                      <span className="font-mono-meta text-[10px] uppercase text-[#525866] block">
                        Next
                      </span>
                      <span className="text-sm font-medium text-[#111318]">{nextProject.title}</span>
                    </span>
                    <span className="w-8 h-8 rounded-full border border-[#E2E4E9] bg-white flex items-center justify-center group-hover:bg-[#111318] group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                ) : (
                  <span />
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
