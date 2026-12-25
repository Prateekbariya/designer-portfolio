import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CategoryCard {
  code: string;
  label: string;
  href: string;
  note: string;
  /** Optional individual image path; defaults to crisp slice of /portfolio-categories.jpg */
  imageSrc?: string;
  sliceIndex: number;
}

const categories: CategoryCard[] = [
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
          {categories.map((cat) => {
            const bgPosX = `${(cat.sliceIndex / 6) * 100}%`;
            return (
              <a
                key={cat.code}
                href={cat.href}
                onContextMenu={(e) => e.preventDefault()}
                className="group relative rounded-2xl glass-dark hover:border-[#38BDF8]/70 hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden min-h-[270px]"
              >
                {/* Individual visual artwork area (bottom-to-top fade) */}
                <div className="relative h-36 w-full overflow-hidden shrink-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                    style={
                      cat.imageSrc
                        ? {
                            backgroundImage: `url(${cat.imageSrc})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }
                        : {
                            backgroundImage: 'url(/portfolio-categories.jpg)',
                            backgroundSize: '740% auto',
                            backgroundPosition: `${bgPosX} 86%`,
                            backgroundRepeat: 'no-repeat',
                          }
                    }
                  />
                  {/* Smooth Down-to-Up Dark Fade */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-[#0A0E17]/35 to-[#0A0E17]/20"
                  />

                  {/* Top index + arrow overlay */}
                  <div className="relative z-10 flex items-center justify-between p-3.5">
                    <span className="font-mono-meta text-xs text-[#38BDF8] drop-shadow">
                      {cat.code}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all drop-shadow" />
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-4 pt-2 flex-1 flex flex-col justify-end bg-[#0A0E17]/90">
                  <h3 className="font-display text-base font-semibold text-white leading-snug">
                    {cat.label}
                  </h3>
                  <p className="text-[11px] text-[#94A3B8] mt-1.5 leading-relaxed">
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
