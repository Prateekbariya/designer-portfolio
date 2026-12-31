import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index?: string;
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
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-7 border-b ${
        dark ? 'border-white/15' : 'border-[#E2E4E9]'
      }`}
    >
      <div className={rightSlot ? 'max-w-2xl' : 'w-full'}>
        <div className="flex items-center gap-3 mb-2">
          {index && (
            <>
              <span className="font-mono-meta text-xs text-[#38BDF8] tracking-[0.14em]">
                {index}
              </span>
              <span
                className={`w-8 h-px ${dark ? 'bg-white/25' : 'bg-[#CBD0DA]'}`}
                aria-hidden="true"
              />
            </>
          )}
          <span
            className={`font-mono-meta text-xs uppercase tracking-[0.16em] ${
              dark ? 'text-[#CBD5E1]' : 'text-[#525866]'
            }`}
          >
            {eyebrow}
          </span>
        </div>

        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] ${
            dark ? 'text-[#F8FAFC]' : 'text-[#111318]'
          }`}
        >
          {title}{' '}
          {italicAccent && (
            <span className="font-serif-editorial italic font-normal text-[#38BDF8]">
              {italicAccent}
            </span>
          )}
        </h2>

        <p
          className={`mt-2.5 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-[#CBD5E1]' : 'text-[#525866]'
          }`}
        >
          {description}
        </p>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
};
