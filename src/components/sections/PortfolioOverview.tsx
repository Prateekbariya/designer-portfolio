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
    label: 'Pharmaceutical Design',
    href: '#pharmaceutical',
    note: 'Medicine cartons, blister packs, syrup labels & detailing aids',
    imageSrc: '/portfolio/pharma/couflex-shelf.jpg',
    sliceIndex: 0,
  },
  {
    code: '02',
    label: 'Nutraceutical Product Design',
    href: '#nutraceutical',
    note: 'Protein tubs, vitamins, herbal pouches & wellness lines',
    imageSrc: '/portfolio/nutra/melatonin-pack.jpg',
    sliceIndex: 1,
  },
  {
    code: '03',
    label: 'Cosmetics & Beauty Design',
    href: '#cosmetics',
    note: 'Skincare, serums, creams, haircare & perfume packaging',
    imageSrc: '/portfolio/cosmetics/mask-lifestyle.jpg',
    sliceIndex: 4,
  },
  {
    code: '04',
    label: 'FMCG Packaging',
    href: '#fmcg',
    note: 'Spices, beverages, homecare & fast-moving retail packaging',
    imageSrc: '/portfolio/pure-nature/group-apple-orange-kiwi.jpg',
    sliceIndex: 3,
  },
  {
    code: '05',
    label: 'Branding & Other Creative Work',
    href: '#branding',
    note: 'Logos, brand identity, brochures, flyers & catalogues',
    imageSrc: '/portfolio/branding/adeshwara-cover.jpg',
    sliceIndex: 5,
  },
  {
    code: '06',
    label: 'Social Media Creative Portfolio',
    href: '#social-media',
    note: 'Instagram posts, carousels, ads, stories & banners',
    imageSrc: '/portfolio/social/divineglam-sunscreen-post.jpg',
    sliceIndex: 6,
  },
  {
    code: '07',
    label: 'Outdoor, Billboard & Exhibition',
    href: '#outdoor',
    note: 'Hoardings, wall posters, shop banners & stall branding',
    imageSrc: '/portfolio/nutra/melatonin-billboard.jpg',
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
                className="group relative rounded-2xl border border-white/12 bg-[#090D16] hover:border-[#38BDF8]/70 hover:-translate-y-1.5 hover:shadow-[0_12px_36px_-8px_rgba(56,189,248,0.28)] transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Individual visual artwork area (seamless bottom-to-top fade) */}
                <div className="relative h-40 w-full overflow-hidden shrink-0">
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
                            backgroundSize: '760% auto',
                            backgroundPosition: `${bgPosX} 88%`,
                            backgroundRepeat: 'no-repeat',
                          }
                    }
                  />
                  {/* Smooth Down-to-Up Dark Fade */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/25 to-transparent"
                  />

                  {/* Top crisp frosted pills for index & arrow */}
                  <div className="relative z-10 flex items-center justify-between p-2.5">
                    <span className="font-mono-meta text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#07090E]/75 backdrop-blur-md border border-white/15 text-[#38BDF8]">
                      {cat.code}
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#07090E]/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/85 group-hover:bg-[#38BDF8] group-hover:text-[#07090E] group-hover:border-[#38BDF8] transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Top-aligned copy so every title sits on one clean horizontal line */}
                <div className="p-4 pt-2 flex-1 flex flex-col justify-start bg-[#090D16]">
                  <h3 className="font-display text-[15px] font-semibold text-white leading-snug group-hover:text-[#38BDF8] transition-colors">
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
