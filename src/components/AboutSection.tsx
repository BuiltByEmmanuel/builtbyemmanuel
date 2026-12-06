import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { AboutPortraitArtwork } from './AboutPortraitArtwork';

interface AboutSectionProps {
  onOpenAboutModal: () => void;
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenAboutModal }) => {
  const prefersReducedMotion = useReducedMotion();

  const slideFromSide = (direction: 'left' | 'right', delay = 0) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 1, x: 0 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, x: direction === 'left' ? -72 : 72 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: {
            duration: 1.05,
            delay,
            ease: EASE_NATURAL,
          },
        };

  const riseFromBottom = (delay = 0.26) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 1, y: 0 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 36 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: {
            duration: 1.05,
            delay,
            ease: EASE_NATURAL,
          },
        };

  return (
    <section
      id="about"
      aria-label="About BuiltByEmmanuel"
      className="relative bg-[#f5f5f5] pt-14 pb-24 md:pt-20 md:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      {/* Architectural Vertical Grid Lines continuing from hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[920px] grid grid-cols-4 px-4 sm:px-6"
      >
        <div className="border-l border-r border-black/[0.045] h-full" />
        <div className="border-r border-black/[0.045] h-full" />
        <div className="border-r border-black/[0.045] h-full" />
        <div className="border-r border-black/[0.045] h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-[920px]">
        {/* Section Title + Script Tagline entering from opposite sides */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6 mb-10 md:mb-12">
          <motion.h2
            {...slideFromSide('left', 0)}
            className="font-display-sans font-medium text-[44px] sm:text-[62px] leading-[1.02] tracking-[-0.04em] text-[#141414]"
          >
            <span className="block">Here&apos;s a</span>
            <span className="block">bit about me</span>
          </motion.h2>
          <motion.p
            {...slideFromSide('right', 0.08)}
            className="font-script italic text-[17px] sm:text-[19px] leading-[1.2] text-[#2E2E2E] sm:pb-1.5"
          >
            <span className="block">Building</span>
            <span className="block">simple user experiences.</span>
          </motion.p>
        </div>

        {/* Mobile Portrait (visible below md so text never collides with oval) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.05, ease: EASE_NATURAL }}
          className="md:hidden flex justify-center mb-6"
        >
          <div className="w-[230px] h-[290px] rounded-full overflow-hidden shadow-[0_0_32px_10px_rgba(255,255,255,0.9),0_20px_48px_-12px_rgba(0,0,0,0.16)] ring-1 ring-black/[0.06] bg-[#F5F5F7]">
            <AboutPortraitArtwork />
          </div>
        </motion.div>

        {/* Layered Horizontal Cards + Centered Overlapping Portrait Oval */}
        <div className="relative py-2 md:py-14">
          {/* Top White Stat Strip: Speciality & Location boxes sliding in from opposite sides */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
            <motion.div
              {...slideFromSide('left', 0.14)}
              className="rounded-[14px] md:rounded-r-none bg-white px-6 py-6 sm:px-9 sm:py-8 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.08)]"
            >
              <p className="text-[12.5px] sm:text-[13px] font-normal text-[#7A7A7A] mb-2">
                Speciality:
              </p>
              <p className="font-display-sans font-medium text-[20px] md:text-[24px] lg:text-[28px] leading-[1.2] tracking-[-0.025em] text-[#141414]">
                <span>
                  Full-Stack Dev <span className="text-[#A3A3A3] font-normal">&amp;</span>
                </span>
                <span className="block">Product Strategy</span>
              </p>
            </motion.div>

            <motion.div
              {...slideFromSide('right', 0.14)}
              className="rounded-[14px] md:rounded-l-none bg-white px-6 py-6 sm:px-9 sm:py-8 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.08)] md:text-right"
            >
              <p className="text-[12.5px] sm:text-[13px] font-normal text-[#7A7A7A] mb-2">
                Location:
              </p>
              <p className="font-display-sans font-medium text-[20px] md:text-[24px] lg:text-[28px] leading-[1.2] tracking-[-0.025em] text-[#141414]">
                <span>Remote,</span>
                <span className="block">Worldwide</span>
              </p>
            </motion.div>
          </div>

          {/* Bottom White Stat Strip: Projects & Experience boxes sliding in from opposite sides */}
          <div className="relative z-10 mt-6 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0">
            <motion.div
              {...slideFromSide('left', 0.2)}
              className="rounded-[14px] md:rounded-r-none bg-white px-6 py-6 sm:px-9 sm:py-8 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.08)]"
            >
              <p className="text-[12.5px] sm:text-[13px] font-normal text-[#7A7A7A] mb-2">
                Projects:
              </p>
              <p className="font-display-sans font-medium text-[20px] md:text-[24px] lg:text-[28px] leading-[1.2] tracking-[-0.025em] text-[#141414] tabular-nums">
                60+ Completed
              </p>
            </motion.div>

            <motion.div
              {...slideFromSide('right', 0.2)}
              className="rounded-[14px] md:rounded-l-none bg-white px-6 py-6 sm:px-9 sm:py-8 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.08)] md:text-right"
            >
              <p className="text-[12.5px] sm:text-[13px] font-normal text-[#7A7A7A] mb-2">
                Experience:
              </p>
              <p className="font-display-sans font-medium text-[20px] md:text-[24px] lg:text-[28px] leading-[1.2] tracking-[-0.025em] text-[#141414] tabular-nums">
                8 Years
              </p>
            </motion.div>
          </div>

          {/* Centered Overlapping Oval Portrait (md+) */}
          <div className="hidden md:flex items-center justify-center pointer-events-none absolute inset-0 z-20">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: prefersReducedMotion ? 0 : 1.15, ease: EASE_NATURAL }}
              className="relative md:w-[270px] md:h-[350px] lg:w-[330px] lg:h-[425px] rounded-full overflow-hidden shadow-[0_0_46px_16px_rgba(255,255,255,0.92),0_26px_60px_-12px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.06] bg-[#F5F5F7]"
            >
              <AboutPortraitArtwork />
            </motion.div>
          </div>
        </div>

        {/* Centered Bottom CTA rising from below */}
        <motion.div
          {...riseFromBottom(0.26)}
          className="mt-12 md:mt-16 flex justify-center"
        >
          <button
            type="button"
            onClick={onOpenAboutModal}
            className="btn-tactile-dark group inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full text-white text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>More About Me</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#141414] flex items-center justify-center">
              <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
