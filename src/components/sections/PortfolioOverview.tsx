import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const indexCards = [
  {
    code: '01',
    label: 'Pharma',
    href: '#pharmaceutical',
    note: 'Medicine cartons, blister packs, syrup labels & detailing aids',
    sliceIndex: 0,
  },
  {
    code: '02',
    label: 'Nutraceuticals',
    href: '#nutraceutical',
    note: 'Protein tubs, vitamins, herbal pouches & wellness lines',
    sliceIndex: 1,
  },
  {
    code: '03',
    label: 'Homecare',
    href: '#branding',
    note: 'Detergent, surface cleaner & household product labels',
    sliceIndex: 2,
  },
  {
    code: '04',
    label: 'FMCG',
    href: '#branding',
    note: 'Fast-moving retail packaging, pouches & shelf displays',
    sliceIndex: 3,
  },
  {
    code: '05',
    label: 'Personal Care',
    href: '#cosmetics',
    note: 'Skincare, serums, creams, haircare & perfume packaging',
    sliceIndex: 4,
  },
  {
    code: '06',
    label: 'Branding & Packaging',
    href: '#branding',
    note: 'Logos, brand identity, brochures, flyers & catalogues',
    sliceIndex: 5,
  },
  {
    code: '07',
    label: 'Social Media',
    href: '#social-media',
    note: 'Instagram posts, carousels, ads, stories & banners',
    sliceIndex: 6,
  },
];

export const PortfolioOverview: React.FC = () => {
  return (
    <section id="portfolio" className="mesh-dark text-[#F8FAFC] py-12 border-y border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
            Portfolio Categories
          </span>
          <span className="font-mono-meta text-xs text-[#94A3B8]">
            All 7 Core Disciplines
          </span>
        </div>

        {/* Desktop: Exact 7-panel visual showcase with interactive clickable overlays */}
        <div className="hidden lg:grid relative grid-cols-7 rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
          <img
            src="/portfolio-categories.jpg"
            alt="Portfolio Categories: Pharma, Nutraceuticals, Homecare, FMCG, Personal Care, Branding & Packaging, Social Media"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="w-full h-auto col-span-7 block select-none pointer-events-none"
          />
          <div className="absolute inset-0 grid grid-cols-7">
            {indexCards.map((card) => (
              <a
                key={card.code}
                href={card.href}
                aria-label={`${card.label} — ${card.note}`}
                title={`${card.label}: ${card.note}`}
                className="group relative border-r border-white/5 last:border-r-0 hover:bg-[#38BDF8]/12 transition-colors flex items-end justify-center pb-3"
              >
                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#07090E]/85 border border-[#38BDF8]/60 text-[11px] font-medium text-white backdrop-blur-md">
                  Explore
                  <ArrowUpRight className="w-3 h-3 text-[#38BDF8]" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet: Clean responsive cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-3.5">
          {indexCards.map((card) => (
            <a
              key={card.code}
              href={card.href}
              className="group p-4 rounded-2xl glass-dark hover:border-[#38BDF8]/70 transition-all flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-xs text-[#38BDF8]">{card.code}</span>
                <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">{card.label}</h3>
                <p className="text-[11px] text-[#94A3B8] mt-1 leading-relaxed">{card.note}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
