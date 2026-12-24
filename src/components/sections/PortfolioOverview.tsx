import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { pharmaceuticalProjects } from '../../data/pharmaceutical';
import { nutraceuticalProjects } from '../../data/nutraceutical';
import { cosmeticProjects } from '../../data/cosmetics';
import { socialMediaCreatives } from '../../data/socialMedia';
import { brandingProjects } from '../../data/branding';

const indexCards = [
  {
    code: '01',
    label: 'Pharmaceutical',
    count: `${pharmaceuticalProjects.length} Categories`,
    href: '#pharmaceutical',
    note: 'Cartons, blisters, syrup labels & detailing aids',
  },
  {
    code: '02',
    label: 'Nutraceutical',
    count: `${nutraceuticalProjects.length} Categories`,
    href: '#nutraceutical',
    note: 'Protein tubs, vitamins, herbal pouches & wellness',
  },
  {
    code: '03',
    label: 'Cosmetics',
    count: `${cosmeticProjects.length} Categories`,
    href: '#cosmetics',
    note: 'Skincare, serums, creams, haircare & perfume',
  },
  {
    code: '04',
    label: 'Social Media',
    count: `${socialMediaCreatives.length} Categories`,
    href: '#social-media',
    note: 'Posts, carousels, ads, stories & banners',
  },
  {
    code: '05',
    label: 'Branding & Print',
    count: `${brandingProjects.length} Categories`,
    href: '#branding',
    note: 'Logos, identities, brochures & catalogues',
  },
];

export const PortfolioOverview: React.FC = () => {
  return (
    <section id="portfolio" className="mesh-dark text-[#F8FAFC] py-16 border-y border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
            Selected Portfolio Directory
          </span>
          <span className="font-mono-meta text-xs text-[#94A3B8]">
            Jump directly to a discipline
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {indexCards.map((card) => (
            <a
              key={card.code}
              href={card.href}
              className="group p-5 rounded-2xl glass-dark hover:border-[#38BDF8]/70 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-xs text-[#38BDF8]">{card.code}</span>
                <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{card.label}</h3>
                <p className="font-mono-meta text-[10px] text-[#60A5FA] mt-0.5">{card.count}</p>
                <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">{card.note}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
