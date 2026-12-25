import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollStage3DProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps a section in a subtle 3D perspective scroll stage:
 * gently lifts, un-tilts on X axis, and scales into crisp focus as it enters the viewport.
 */
export const ScrollStage3D: React.FC<ScrollStage3DProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.22'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [4, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.98, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 1], [0.7, 0.96, 1]);

  return (
    <div ref={ref} style={{ perspective: '1600px' }} className={`overflow-x-clip ${className}`}>
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformOrigin: '50% 0%',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
