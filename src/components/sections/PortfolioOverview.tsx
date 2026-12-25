import React from 'react';
import {
  ArrowUpRight,
  Pill,
  Dumbbell,
  Home,
  ShoppingBag,
  Sparkles,
  Package,
  Share2,
} from 'lucide-react';

const categories = [
  {
    code: '01',
    label: 'Pharma',
    href: '#pharmaceutical',
    note: 'Medicine cartons, blister packs, syrup labels & detailing aids',
    icon: Pill,
    accent: 'from-[#2563EB]/25 to-[#38BDF8]/10',
  },
  {
    code: '02',
    label: 'Nutraceuticals',
    href: '#nutraceutical',
    note: 'Protein tubs, vitamins, herbal pouches & wellness lines',
    icon: Dumbbell,
    accent: 'from-[#10B981]/25 to-[#38BDF8]/10',
  },
  {
    code: '03',
    label: 'Homecare',
    href: '#branding',
    note: 'Detergent, surface cleaner & household product labels',
    icon: Home,
    accent: 'from-[#0EA5E9]/25 to-[#6366F1]/10',
  },
  {
    code: '04',
    label: 'FMCG',
    href: '#branding',
    note: 'Fast-moving retail packaging, pouches & shelf displays',
    icon: ShoppingBag,
    accent: 'from-[#F59E0B]/20 to-[#38BDF8]/10',
  },
  {
    code: '05',
    label: 'Personal Care',
    href: '#cosmetics',
    note: 'Skincare, serums, creams, haircare & perfume packaging',
    icon: Sparkles,
    accent: 'from-[#EC4899]/20 to-[#38BDF8]/10',
  },
  {
    code: '06',
    label: 'Branding & Packaging',
    href: '#branding',
    note: 'Logos, brand identity, brochures, flyers & catalogues',
    icon: Package,
    accent: 'from-[#6366F1]/25 to-[#38BDF8]/10',
  },
  {
    code: '07',
    label: 'Social Media',
    href: '#social-media',
    note: 'Instagram posts, carousels, ads, stories & banners',
    icon: Share2,
    accent: 'from-[#38BDF8]/25 to-[#2563EB]/10',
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
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <a
                key={cat.code}
                href={cat.href}
                className="group relative p-4 rounded-2xl glass-dark hover:border-[#38BDF8]/70 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between gap-5 overflow-hidden"
              >
                {/* Soft discipline gradient glow on hover */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-br ${cat.accent} opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono-meta text-xs text-[#38BDF8]">{cat.code}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <div className="relative z-10 flex items-center justify-center py-2">
                  <span className="w-12 h-12 rounded-2xl glass-pill flex items-center justify-center text-[#38BDF8] group-hover:bg-[#38BDF8] group-hover:text-[#07090E] group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-base font-semibold text-white leading-snug">
                    {cat.label}
                  </h3>
                  <p className="text-[11px] text-[#CBD5E1]/85 mt-1.5 leading-relaxed">
                    {cat.note}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
