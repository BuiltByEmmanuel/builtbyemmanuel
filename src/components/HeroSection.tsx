import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroSectionProps {
  onStartProject: () => void;
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartProject }) => {
  const prefersReducedMotion = useReducedMotion();

  const riseUp = (delay: number, distance = 34, duration = 1.2) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 1, y: 0 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: distance },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration,
            delay,
            ease: EASE_NATURAL,
          },
        };

  return (
    <section
      id="home"
      className="relative bg-[#f5f5f5] overflow-hidden -mt-[82px] pt-[148px] md:pt-[156px] pb-10 md:pb-14"
    >
      {/* Architectural Vertical Grid Lines matching the studio canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[920px] grid grid-cols-4 px-4 sm:px-6"
      >
        <div className="border-l border-r border-black/[0.045] h-full" />
        <div className="border-r border-black/[0.045] h-full" />
        <div className="border-r border-black/[0.045] h-full" />
        <div className="border-r border-black/[0.045] h-full" />
      </div>

      {/* Main Centered Hero Typographic Lockup */}
      <div className="relative z-10 mx-auto max-w-[840px] px-6">
        {/* Calligraphic Intro Kicker positioned above "iltBy" */}
        <div className="ml-[14%] sm:ml-[21%] mb-1">
          <p className="font-script italic text-[#222222] text-[19px] sm:text-[22px] leading-[1.16] tracking-[-0.005em]">
            <motion.span className="block" {...riseUp(0.08, 22, 1.05)}>
              Hello,
            </motion.span>
            <motion.span className="block" {...riseUp(0.2, 22, 1.05)}>
              I&apos;m a product-focused
            </motion.span>
            <motion.span className="block" {...riseUp(0.32, 22, 1.05)}>
              Full-Stack Developer.
            </motion.span>
          </p>
        </div>

        {/* Display Brand Prefix */}
        <motion.h1
          {...riseUp(0.44, 48, 1.25)}
          className="font-display-sans font-extrabold text-[#141414] text-[clamp(4.75rem,13.5vw,11.25rem)] leading-[0.94] tracking-[-0.048em] select-none"
        >
          BuiltBy
        </motion.h1>

        {/* Second Row: Script Brand Name + Strategic Value Proposition & CTA */}
        <div className="mt-2 md:mt-3 flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-10">
          <motion.div
            {...riseUp(0.58, 42, 1.25)}
            className="font-script font-bold italic text-[#141414] text-[clamp(3.1rem,7.8vw,6.4rem)] leading-[0.95] tracking-[-0.015em] pl-1 md:pl-2 select-none shrink-0"
          >
            Emmanuel
          </motion.div>

          <div className="max-w-[345px] md:pt-5 md:mr-2">
            <motion.p
              {...riseUp(0.7, 28, 1.15)}
              className="text-[14px] sm:text-[14.5px] leading-[1.58] text-[#595959] font-normal"
            >
              I specialize in strategic web and app development that drives growth
              and elevates your brand&apos;s online presence, aiming to build all
              the digital tools needed to draw in customers and turn them into
              sales.
            </motion.p>

            <motion.div className="mt-6" {...riseUp(0.84, 24, 1.1)}>
              <button
                type="button"
                onClick={onStartProject}
                className="btn-tactile-dark group inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full text-white text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                <span>Start a Project</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#141414] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
