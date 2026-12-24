import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import {
  pharmaceuticalCategories,
  pharmaceuticalProjects,
} from '../../data/pharmaceutical';
import { SectionHeader } from '../ui/SectionHeader';
import { FilterBar } from '../ui/FilterBar';
import { MockupPlate } from '../ui/MockupPlate';

interface PharmaceuticalSectionProps {
  onSelectProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

export const PharmaceuticalSection: React.FC<PharmaceuticalSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? pharmaceuticalProjects
        : pharmaceuticalProjects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="pharmaceutical" className="bg-[#F7F7F5] text-[#111318] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="02"
          eyebrow="Pharmaceutical Design"
          title="Clinical precision in"
          italicAccent="every carton."
          description="Structured medicine packaging, blister packs, syrup labels, brochures, and healthcare marketing visuals engineered for clarity and regulatory readiness."
          rightSlot={
            <span className="font-mono-meta text-xs px-3.5 py-1.5 rounded-full bg-white border border-[#E2E4E9] text-[#525866]">
              {filtered.length} {filtered.length === 1 ? 'Project' : 'Projects'}
            </span>
          }
        />

        <FilterBar
          categories={pharmaceuticalCategories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          layoutGroupId="pharma-filter"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.05 }}
              onClick={() => onSelectProject(project, filtered)}
              className="group rounded-2xl overflow-hidden bg-white border border-[#E2E4E9] hover:border-[#2563EB]/50 transition-all duration-300 flex flex-col cursor-pointer shadow-sm hover:shadow-xl hover:shadow-black/5"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-[#E2E4E9]">
                <MockupPlate
                  code={project.code}
                  title={project.title}
                  subtitle={project.brand}
                  variant={project.mockupVariant}
                  discipline="pharmaceutical"
                  imageSrc={project.imageSrc}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#2563EB]">
                      {project.category}
                    </span>
                    <span className="font-mono-meta text-[10px] text-[#646B7A]">
                      {project.brand}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#111318] group-hover:text-[#2563EB] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#525866] mt-2 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECECE8] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#111318]">View Project</span>
                  <span className="w-8 h-8 rounded-full bg-[#F7F7F5] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
