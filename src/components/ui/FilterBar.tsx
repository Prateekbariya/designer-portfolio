import React from 'react';
import { motion } from 'framer-motion';

interface FilterBarProps {
  categories: readonly string[];
  activeCategory: string;
  onSelect: (category: string) => void;
  layoutGroupId: string;
  items?: readonly { category: string }[];
  dark?: boolean;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  activeCategory,
  onSelect,
  layoutGroupId,
  items,
  dark = false,
}) => {
  const visibleCategories = items
    ? categories.filter(
        (category) => category === 'All' || items.some((item) => item.category === category)
      )
    : categories;

  if (visibleCategories.length <= 2) {
    return null;
  }

  return (
    <div
      role="tablist"
      aria-label="Portfolio category filter"
      className="flex flex-wrap items-center gap-2 pb-2 mb-8"
    >
      {visibleCategories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`relative whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              isActive
                ? dark
                  ? 'text-[#0F1115]'
                  : 'text-white'
                : dark
                  ? 'text-[#A3A8B4] hover:text-white border border-[#262A34] bg-[#161920]/70'
                  : 'text-[#525866] hover:text-[#111318] border border-[#E2E4E9] bg-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={`absolute inset-0 rounded-full -z-0 ${
                  dark ? 'bg-[#F7F7F5]' : 'bg-[#111318]'
                }`}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
};
