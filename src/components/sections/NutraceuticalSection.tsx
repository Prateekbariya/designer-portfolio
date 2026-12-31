import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import {
  nutraceuticalCategories,
  nutraceuticalProjects,
} from '../../data/nutraceutical';
import { SectionHeader } from '../ui/SectionHeader';
import { FilterBar } from '../ui/FilterBar';
import { MockupPlate } from '../ui/MockupPlate';
import { TiltCard } from '../ui/TiltCard';

interface NutraceuticalSectionProps {
  onSelectProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

export const NutraceuticalSection: React.FC<NutraceuticalSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? nutraceuticalProjects
        : nutraceuticalProjects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="nutraceutical"
      className="bg-[#FFFFFF] text-[#111318] pt-8 pb-12 md:pt-10 md:pb-14 border-t border-[#E2E4E9] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#38BDF8]/12 blur-[110px]"
      />
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="02"
          eyebrow="Nutraceutical Product Design"
          title="Shelf-ready wellness &"
          italicAccent="supplement lines."
          description="High-impact packaging for protein tubs, daily vitamins, herbal extracts, immunity shots, and direct-to-consumer nutrition brands."
          rightSlot={
            <span className="font-mono-meta text-xs px-3.5 py-1.5 rounded-full bg-[#F7F7F5] border border-[#E2E4E9] text-[#525866]">
              {filtered.length} {filtered.length === 1 ? 'Product' : 'Products'}
            </span>
          }
        />

        <FilterBar
          categories={nutraceuticalCategories}
          items={nutraceuticalProjects}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          layoutGroupId="nutra-filter"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <TiltCard
              key={project.id}
              delay={(idx % 3) * 0.05}
              onClick={() => onSelectProject(project, filtered)}
              className="group rounded-2xl overflow-hidden glass-light hover:border-[#2563EB]/50 transition-colors duration-300 flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden border-b border-[#E2E4E9]">
                <MockupPlate
                  code={project.code}
                  title={project.title}
                  subtitle={project.packagingType}
                  variant={project.mockupVariant}
                  discipline="nutraceutical"
                  imageSrc={project.imageSrc}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                <div>
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#3B5E4B]">
                    {project.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#111318] mt-1.5 group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>
                  {project.packagingType && (
                    <p className="font-mono-meta text-[11px] text-[#646B7A] mt-1">
                      {project.packagingType}
                    </p>
                  )}
                  <p className="text-sm text-[#525866] mt-2.5 leading-relaxed line-clamp-2">
                    {project.designConcept ?? project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECECE8] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#111318]">Explore Packaging</span>
                  <ArrowUpRight className="w-4 h-4 text-[#111318] group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};
