import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicAccent?: string;
  description: string;
  dark?: boolean;
  rightSlot?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  italicAccent,
  description,
  dark = false,
  rightSlot,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b ${
        dark ? 'border-[#262A34]' : 'border-[#E2E4E9]'
      }`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono-meta text-xs text-[#3B82F6] tracking-[0.14em]">
            {index}
          </span>
          <span
            className={`w-8 h-px ${dark ? 'bg-[#3A4050]' : 'bg-[#CBD0DA]'}`}
            aria-hidden="true"
          />
          <span
            className={`font-mono-meta text-xs uppercase tracking-[0.16em] ${
              dark ? 'text-[#A3A8B4]' : 'text-[#525866]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] ${
            dark ? 'text-[#F7F7F5]' : 'text-[#111318]'
          }`}
        >
          {title}{' '}
          {italicAccent && (
            <span className="font-serif-editorial italic font-normal text-[#3B82F6]">
              {italicAccent}
            </span>
          )}
        </h2>
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-[#A3A8B4]' : 'text-[#525866]'
          }`}
        >
          {description}
        </p>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
};
