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
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b ${
        dark ? 'border-[#262A34]' : 'border-[#E2E4E9]'
      }`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-4 overflow-hidden">
          <motion.div
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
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
          </motion.div>
        </div>

        {/* Masked vertical line reveal (narrative studio style) */}
        <div className="overflow-hidden py-1">
          <motion.h2
            initial={{ y: '105%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.78, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] ${
              dark ? 'text-[#F7F7F5]' : 'text-[#111318]'
            }`}
          >
            {title}{' '}
            {italicAccent && (
              <span className="font-serif-editorial italic font-normal text-[#3B82F6]">
                {italicAccent}
              </span>
            )}
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-[#A3A8B4]' : 'text-[#525866]'
          }`}
        >
          {description}
        </motion.p>
      </div>
      {rightSlot && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="shrink-0"
        >
          {rightSlot}
        </motion.div>
      )}
    </motion.div>
  );
};
