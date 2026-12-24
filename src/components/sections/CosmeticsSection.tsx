import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { cosmeticCategories, cosmeticProjects } from '../../data/cosmetics';
import { SectionHeader } from '../ui/SectionHeader';
import { FilterBar } from '../ui/FilterBar';
import { MockupPlate } from '../ui/MockupPlate';

interface CosmeticsSectionProps {
  onSelectProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

export const CosmeticsSection: React.FC<CosmeticsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? cosmeticProjects
        : cosmeticProjects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="cosmetics" className="bg-[#0F1115] text-[#F7F7F5] py-24 md:py-32 surface-grain">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="04"
          eyebrow="Cosmetics & Beauty Design"
          title="Luxury tactile"
          italicAccent="beauty identity."
          description="Elevated packaging for skincare, face creams, serums, haircare, fragrances, and personal care lines crafted with poise and editorial restraint."
          dark
          rightSlot={
            <span className="font-mono-meta text-xs px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#262A34] text-[#A3A8B4]">
              {filtered.length} {filtered.length === 1 ? 'Collection' : 'Collections'}
            </span>
          }
        />

        <FilterBar
          categories={cosmeticCategories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          layoutGroupId="cosmetic-filter"
          dark
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.05 }}
              onClick={() => onSelectProject(project, filtered)}
              className="group rounded-2xl overflow-hidden bg-[#161920] border border-[#262A34] hover:border-[#D8CFC4]/60 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden border-b border-[#262A34]">
                <MockupPlate
                  code={project.code}
                  title={project.title}
                  subtitle={project.brand}
                  variant={project.mockupVariant}
                  discipline="cosmetics"
                  imageSrc={project.imageSrc}
                  dark
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#D8CFC4]">
                    {project.category}
                  </span>
                  <h3 className="font-serif-editorial italic text-2xl text-white mt-1 group-hover:text-[#D8CFC4] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#A3A8B4] mt-2 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#262A34] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#E5E7EB]">View Collection</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D8CFC4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
