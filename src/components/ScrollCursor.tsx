import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export const ScrollCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down');
  const [scrollPercent, setScrollPercent] = useState(0);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 520, damping: 38, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 520, damping: 38, mass: 0.4 });

  const lastScrollY = useRef(0);
  const scrollTimer = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncPointerSupport = () => setEnabled(mediaQuery.matches);
    syncPointerSupport();

    mediaQuery.addEventListener('change', syncPointerSupport);
    return () => mediaQuery.removeEventListener('change', syncPointerSupport);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('is-scrolling-cursor');
      return;
    }

    lastScrollY.current = window.scrollY;

    const handlePointerMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
      setHoverInteractive(interactive);
    };

    const handlePointerLeave = () => {
      setVisible(false);
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current + 1) {
        setScrollDirection('down');
      } else if (currentY < lastScrollY.current - 1) {
        setScrollDirection('up');
      }
      lastScrollY.current = currentY;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        maxScroll > 0 ? Math.min(100, Math.max(0, Math.round((currentY / maxScroll) * 100))) : 0;
      setScrollPercent(pct);

      setIsScrolling(true);
      document.documentElement.classList.add('is-scrolling-cursor');

      if (scrollTimer.current !== null) {
        window.clearTimeout(scrollTimer.current);
      }
      scrollTimer.current = window.setTimeout(() => {
        setIsScrolling(false);
        document.documentElement.classList.remove('is-scrolling-cursor');
      }, 240);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimer.current !== null) {
        window.clearTimeout(scrollTimer.current);
      }
      document.documentElement.classList.remove('is-scrolling-cursor');
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2"
    >
      {isScrolling ? (
        <motion.div
          key="scroll-pill"
          initial={{ scale: 0.65, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 460, damping: 28 }}
          style={{
            background: 'linear-gradient(180deg, #27272a 0%, #111113 100%)',
            boxShadow:
              '0 12px 28px -6px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.22)',
          }}
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-white border border-white/10"
        >
          <span className="w-5 h-5 rounded-full bg-[#00C83C] text-white flex items-center justify-center shrink-0">
            {scrollDirection === 'down' ? (
              <ArrowDown className="w-3 h-3 stroke-[2.75]" />
            ) : (
              <ArrowUp className="w-3 h-3 stroke-[2.75]" />
            )}
          </span>
          <span className="font-display-sans text-[11.5px] font-semibold tracking-tight tabular-nums pr-0.5">
            {scrollPercent}%
          </span>
        </motion.div>
      ) : (
        <motion.div
          key="idle-ring"
          animate={{
            scale: hoverInteractive ? 1.45 : 1,
            borderColor: hoverInteractive
              ? 'rgba(0, 200, 60, 0.55)'
              : 'rgba(20, 20, 20, 0.24)',
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="w-6 h-6 rounded-full border-[1.5px] bg-transparent"
        />
      )}
    </motion.div>
  );
};
