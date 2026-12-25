import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const indexCards = [
  {
    code: '01',
    label: 'Pharma',
    href: '#pharmaceutical',
    note: 'Medicine cartons, blister packs, syrup labels & detailing aids',
  },
  {
    code: '02',
    label: 'Nutraceuticals',
    href: '#nutraceutical',
    note: 'Protein tubs, vitamins, herbal pouches & wellness lines',
  },
  {
    code: '03',
    label: 'Homecare',
    href: '#branding',
    note: 'Detergent, surface cleaner & household product labels',
  },
  {
    code: '04',
    label: 'FMCG',
    href: '#branding',
    note: 'Fast-moving retail packaging, pouches & shelf displays',
  },
  {
    code: '05',
    label: 'Personal Care',
    href: '#cosmetics',
    note: 'Skincare, serums, creams, haircare & perfume packaging',
  },
  {
    code: '06',
    label: 'Branding & Packaging',
    href: '#branding',
    note: 'Logos, brand identity, brochures, flyers & catalogues',
  },
  {
    code: '07',
    label: 'Social Media',
    href: '#social-media',
    note: 'Instagram posts, carousels, ads, stories & banners',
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
          {indexCards.map((card) => (
            <a
              key={card.code}
              href={card.href}
              className="group p-4 rounded-2xl glass-dark hover:border-[#38BDF8]/70 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-xs text-[#38BDF8]">{card.code}</span>
                <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white leading-snug">
                  {card.label}
                </h3>
                <p className="text-[11px] text-[#94A3B8] mt-1.5 leading-relaxed">{card.note}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
