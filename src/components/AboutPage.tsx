import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CareerPathSection } from './CareerPathSection';
import { CertificationsSection } from './CertificationsSection';
import { AboutPortraitArtwork } from './AboutPortraitArtwork';

interface AboutPageProps {
  onStartProject: () => void;
  onNavigateServices: () => void;
}

const PRINCIPLES = [
  {
    number: '01',
    title: 'Product-First Engineering',
    description:
      'Every schema, endpoint, and component is shaped around real user outcomes and measurable conversion rather than over-engineered complexity.',
  },
  {
    number: '02',
    title: 'Tactile 60fps Interfaces',
    description:
      'I pair clean visual hierarchy with responsive micro-interactions and accessible keyboard patterns so web apps feel effortless on every device.',
  },
  {
    number: '03',
    title: 'Reliable End-to-End Delivery',
    description:
      'From initial discovery and API contracts to database tuning and production deployment, I own the full stack with clear communication.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onStartProject,
  onNavigateServices,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="bg-[#f5f5f5]">
      {/* About Hero & Portrait Lockup */}
      <section
        aria-label="About Emmanuel"
        className="relative bg-[#f5f5f5] pt-14 pb-20 md:pt-20 md:pb-24 px-4 sm:px-6 overflow-hidden"
      >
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
          <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6 mb-10 md:mb-12">
            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-sans font-medium text-[44px] sm:text-[62px] leading-[1.02] tracking-[-0.04em] text-[#141414]"
            >
              <span className="block">About</span>
              <span className="block">Emmanuel</span>
            </motion.h1>
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-script italic text-[18px] sm:text-[21px] leading-[1.2] text-[#2E2E2E] sm:pb-1.5"
            >
              <span className="block">Product-focused</span>
              <span className="block">Full-Stack Developer.</span>
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
            {/* Editorial Portrait */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: prefersReducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5 flex justify-center"
            >
              <div className="w-[240px] h-[300px] sm:w-[270px] sm:h-[340px] rounded-full overflow-hidden shadow-[0_0_40px_14px_rgba(255,255,255,0.9),0_26px_60px_-14px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.06] bg-[#F5F5F7]">
                <AboutPortraitArtwork />
              </div>
            </motion.div>

            {/* Bio & Snapshot Cards */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 44 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: prefersReducedMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7 space-y-6"
            >
              <div className="rounded-[24px] bg-white p-7 sm:p-8 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.07)] border border-black/[0.03]">
                <p className="font-display-sans font-medium text-[20px] sm:text-[23px] leading-[1.3] tracking-[-0.025em] text-[#141414]">
                  I help founders and product teams turn ambitious ideas into fast, resilient web applications.
                </p>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#525252]">
                  Over the past 8 years, I&apos;ve partnered with early-stage startups and established digital brands worldwide to architect React &amp; TypeScript frontends, design high-converting product flows, and ship dependable APIs and databases.
                </p>

                <div className="mt-6 pt-6 border-t border-black/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <p className="text-[11px] text-[#8C8C8C]">Experience</p>
                    <p className="mt-0.5 font-display-sans font-semibold text-[18px] text-[#141414]">
                      8 Years
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#8C8C8C]">Shipped</p>
                    <p className="mt-0.5 font-display-sans font-semibold text-[18px] text-[#141414]">
                      60+ Builds
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#8C8C8C]">Location</p>
                    <p className="mt-0.5 font-display-sans font-semibold text-[18px] text-[#141414]">
                      Remote
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#8C8C8C]">Focus</p>
                    <p className="mt-0.5 font-display-sans font-semibold text-[18px] text-[#141414]">
                      Full-Stack
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartProject}
                  className="btn-tactile-dark group inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full text-white text-[14px] font-medium whitespace-nowrap cursor-pointer transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <span>Start a Project</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#141414] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onNavigateServices}
                  className="px-6 py-3 rounded-full bg-white border border-black/[0.07] text-[14px] font-medium text-[#141414] hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  Explore Services
                </button>
              </div>
            </motion.div>
          </div>

          {/* 3 Working Principles */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item, index) => (
              <motion.div
                key={item.number}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.85,
                  delay: prefersReducedMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.06)] border border-black/[0.03] transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-[12px] font-medium text-[#8C8C8C]">{item.number}</p>
                <h2 className="mt-3 font-display-sans font-medium text-[18px] tracking-[-0.02em] text-[#141414]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#595959]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CareerPathSection onOpenAboutModal={onStartProject} />

      <CertificationsSection onOpenAboutModal={onNavigateServices} />
    </div>
  );
};
