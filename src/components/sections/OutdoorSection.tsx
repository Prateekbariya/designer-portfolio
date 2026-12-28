import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { outdoorCategories, outdoorProjects } from '../../data/outdoor';
import { SectionHeader } from '../ui/SectionHeader';
import { FilterBar } from '../ui/FilterBar';
import { MockupPlate } from '../ui/MockupPlate';
import { TiltCard } from '../ui/TiltCard';

interface OutdoorSectionProps {
  onSelectProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

export const OutdoorSection: React.FC<OutdoorSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? outdoorProjects
        : outdoorProjects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="outdoor"
      className="mesh-dark text-[#F8FAFC] pt-8 pb-12 md:pt-10 md:pb-14 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="07"
          eyebrow="Outdoor, Billboard & Exhibition"
          title="Large-format visuals that"
          italicAccent="command attention."
          description="Billboards, hoardings, wall posters, shop banners, glow signboards, retail displays, and exhibition stall branding built for real-world scale."
          dark
          rightSlot={
            <span className="font-mono-meta text-xs px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 text-[#CBD5E1]">
              {filtered.length} {filtered.length === 1 ? 'Work' : 'Works'}
            </span>
          }
        />

        <FilterBar
          categories={outdoorCategories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          layoutGroupId="outdoor-filter"
          dark
        />

        {filtered.length === 0 ? (
          <div className="p-10 rounded-2xl glass-dark text-center text-sm text-[#94A3B8]">
            More real mockups coming soon in this category!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <TiltCard
                key={project.id}
                delay={(idx % 3) * 0.05}
                onClick={() => onSelectProject(project, filtered)}
                className="group rounded-2xl glass-dark hover:border-[#38BDF8]/60 overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <MockupPlate
                    code={project.code}
                    title={project.title}
                    subtitle={project.brand}
                    variant={project.mockupVariant}
                    discipline="branding"
                    imageSrc={project.imageSrc}
                    dark
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-meta mb-1.5">
                      <span className="text-[#38BDF8] uppercase tracking-[0.12em] truncate">
                        {project.category}
                      </span>
                      <span className="text-[#94A3B8] shrink-0">{project.year}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#94A3B8] mt-1.5 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-medium text-white/90">
                    <span>View Project</span>
                    <span className="w-7 h-7 rounded-full border border-white/15 bg-white/5 group-hover:bg-[#38BDF8] group-hover:text-[#07090E] group-hover:border-[#38BDF8] flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
