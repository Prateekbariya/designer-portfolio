import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion';
import { navItems } from '../../data/siteConfig';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const sectionIds = navItems.map((i) => i.id);

export const FuturisticChrome: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorHovering, setCursorHovering] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const activeId = useScrollSpy(sectionIds, 200);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      setPercent(Math.round(v * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine)');
    setIsFinePointer(media.matches);
    if (!media.matches) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setCursorVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="tab"], [role="button"], article'
      );
      setCursorHovering(Boolean(interactive));
    };

    const handleLeave = () => setCursorVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY]);

  const activeIndex = Math.max(0, navItems.findIndex((i) => i.id === activeId));

  return (
    <>
      {/* Top Scroll Progress Laser Rail */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.9)]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* Right-Edge Telemetry Chapter Rail (Desktop XL+) */}
      <aside
        aria-label="Scroll progress indicator"
        className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-auto"
      >
        <span className="font-mono-meta text-[10px] tracking-[0.16em] text-[#3B82F6] bg-[#0F1115]/85 border border-[#262A34] px-2 py-1 rounded-full backdrop-blur-sm">
          {String(activeIndex + 1).padStart(2, '0')}
        </span>

        <div className="flex flex-col items-center gap-2 py-2 px-1.5 rounded-full bg-[#0F1115]/75 border border-[#262A34] backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                title={item.label}
                aria-label={`Jump to ${item.label}`}
                className="group relative flex items-center justify-center w-3 h-3"
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-2 h-2 bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]'
                      : 'w-1.5 h-1.5 bg-[#6B7280]/60 group-hover:bg-white'
                  }`}
                />
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-6 whitespace-nowrap font-mono-meta text-[10px] px-2 py-0.5 rounded bg-[#0F1115] text-white border border-[#262A34]">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>

        <span className="font-mono-meta text-[10px] text-[#8B92A2] bg-[#0F1115]/85 border border-[#262A34] px-2 py-1 rounded-full backdrop-blur-sm tabular-nums">
          {String(percent).padStart(2, '0')}%
        </span>
      </aside>

      {/* Precision Futuristic Cursor (Desktop Fine Pointers Only) */}
      {isFinePointer && (
        <>
          <motion.div
            aria-hidden="true"
            className="fixed top-0 left-0 z-[70] pointer-events-none mix-blend-difference"
            style={{
              x: cursorX,
              y: cursorY,
              translateX: '-50%',
              translateY: '-50%',
              opacity: cursorVisible ? 1 : 0,
            }}
          >
            <div
              className={`rounded-full bg-white transition-all duration-200 ${
                cursorHovering ? 'w-1.5 h-1.5' : 'w-2 h-2'
              }`}
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="fixed top-0 left-0 z-[69] pointer-events-none"
            style={{
              x: ringX,
              y: ringY,
              translateX: '-50%',
              translateY: '-50%',
              opacity: cursorVisible ? 1 : 0,
            }}
          >
            <motion.div
              animate={{
                width: cursorHovering ? 46 : 28,
                height: cursorHovering ? 46 : 28,
                borderColor: cursorHovering ? 'rgba(59, 130, 246, 0.95)' : 'rgba(148, 163, 184, 0.5)',
                backgroundColor: cursorHovering ? 'rgba(37, 99, 235, 0.12)' : 'rgba(0, 0, 0, 0)',
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="rounded-full border backdrop-blur-[1px]"
            />
          </motion.div>
        </>
      )}
    </>
  );
};
