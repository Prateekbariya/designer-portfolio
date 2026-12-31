import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { fmcgCategories, fmcgProjects } from '../../data/fmcg';
import { SectionHeader } from '../ui/SectionHeader';
import { FilterBar } from '../ui/FilterBar';
import { MockupPlate } from '../ui/MockupPlate';
import { TiltCard } from '../ui/TiltCard';

interface FmcgSectionProps {
  onSelectProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

export const FmcgSection: React.FC<FmcgSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? fmcgProjects
        : fmcgProjects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="fmcg"
      className="mesh-light text-[#111318] pt-8 pb-12 md:pt-10 md:pb-14 border-t border-[#E2E4E9]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="04"
          eyebrow="FMCG Packaging"
          title="Retail-ready beverage &"
          italicAccent="consumer goods."
          description="High-impact packaging labels, cans, and campaign creatives for drinking water, fruit juices, and fast-moving consumer products."
          rightSlot={
            <span className="font-mono-meta text-xs px-3.5 py-1.5 rounded-full bg-white border border-[#E2E4E9] text-[#525866]">
              {filtered.length} {filtered.length === 1 ? 'Product Line' : 'Product Lines'}
            </span>
          }
        />

        <FilterBar
          categories={fmcgCategories}
          items={fmcgProjects}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          layoutGroupId="fmcg-filter"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <TiltCard
              key={project.id}
              delay={(idx % 3) * 0.05}
              onClick={() => onSelectProject(project, filtered)}
              className="group rounded-2xl overflow-hidden glass-light hover:border-[#2563EB]/60 transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-[#E2E4E9]">
                <MockupPlate
                  code={project.code}
                  title={project.title}
                  subtitle={project.brand}
                  variant={project.mockupVariant}
                  discipline="branding"
                  imageSrc={project.imageSrc}
                  fit={project.id === 'fm-real-sky-pure' ? 'cover' : 'contain'}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                <div>
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#2563EB]">
                    {project.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#111318] mt-1 group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#525866] mt-2 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECECE8] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#111318]">
                    View Gallery ({project.gallery?.length ?? 1})
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#111318] group-hover:text-[#2563EB] transition-colors" />
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
