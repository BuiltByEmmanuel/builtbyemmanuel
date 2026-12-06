import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DisciplineCategory, SERVICE_PILLARS } from '../data/portfolioData';
import { BringToTableSection } from './BringToTableSection';
import { HelpSection } from './HelpSection';

interface ServicesPageProps {
  highlightedService?: Exclude<DisciplineCategory, 'All'>;
  onSelectService: (service: Exclude<DisciplineCategory, 'All'>) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  highlightedService,
  onSelectService,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="bg-[#f5f5f5]">
      {/* Services Hero + Deliverable Breakdown */}
      <section
        aria-label="Services and Engineering Pillars"
        className="relative bg-[#f5f5f5] pt-14 pb-12 md:pt-20 md:pb-16 px-4 sm:px-6 overflow-hidden"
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
              <span className="block">Services &amp;</span>
              <span className="block">Capabilities</span>
            </motion.h1>
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-script italic text-[18px] sm:text-[21px] leading-[1.2] text-[#2E2E2E] sm:pb-1.5"
            >
              <span className="block">Full-stack builds</span>
              <span className="block">designed to convert.</span>
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((pillar, index) => {
              const isHighlighted = highlightedService === pillar.id;
              return (
                <motion.div
                  key={pillar.id}
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.85,
                    delay: prefersReducedMotion ? 0 : 0.1 + index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.07)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                    isHighlighted
                      ? 'ring-2 ring-[#141414] border border-transparent'
                      : 'border border-black/[0.03]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: pillar.accentColor }}
                      />
                      <span className="text-[11.5px] font-medium text-[#7A7A7A]">
                        Typical: {pillar.timeline}
                      </span>
                    </div>

                    <h2 className="font-display-sans font-medium text-[21px] leading-[1.2] tracking-[-0.025em] text-[#141414]">
                      {pillar.id}
                    </h2>

                    <p className="mt-3 text-[13.5px] leading-[1.58] text-[#595959]">
                      {pillar.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-[13px] text-[#2A2A2A]">
                      {pillar.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#141414] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(pillar.id)}
                    className="mt-7 btn-tactile-dark group w-full rounded-full py-2.5 pl-5 pr-2 text-white text-[13px] font-medium flex items-center justify-between cursor-pointer"
                  >
                    <span>Book this service</span>
                    <span className="w-7 h-7 rounded-full bg-white text-[#141414] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <BringToTableSection
        onSelectService={onSelectService}
        onOpenAllServices={() => onSelectService('Web & App Development')}
        ctaLabel="Start a Project"
      />

      <HelpSection onSelectCapability={onSelectService} />
    </div>
  );
};
