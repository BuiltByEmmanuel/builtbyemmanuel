import React from 'react';
import { Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DisciplineCategory, SERVICE_PILLARS } from '../data/portfolioData';

interface ServiceCardsShowcaseProps {
  onSelectService: (category: Exclude<DisciplineCategory, 'All'>) => void;
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

const renderServiceIcon = (id: Exclude<DisciplineCategory, 'All'>) => {
  if (id === 'Web & App Development') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" fill="currentColor" stroke="none" />
        <path d="M14 6l4 4" stroke="#00C83C" strokeWidth="1.6" />
        <path d="M12 20h9" />
      </svg>
    );
  }

  if (id === 'Interactive Frontend') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-white"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="4" y="5" width="9.5" height="14" rx="2.2" />
        <path
          d="M15.6 6.8a1.2 1.2 0 0 1 1.4 1.18v8.04a1.2 1.2 0 0 1-1.4 1.18V6.8Z"
          opacity="0.82"
        />
        <path
          d="M18.8 8.6a1.1 1.1 0 0 1 1.2 1.09v4.62a1.1 1.1 0 0 1-1.2 1.09V8.6Z"
          opacity="0.6"
        />
      </svg>
    );
  }

  return <Layers className="w-6 h-6 text-white fill-white/95 stroke-[1.75]" aria-hidden="true" />;
};

export const ServiceCardsShowcase: React.FC<ServiceCardsShowcaseProps> = ({
  onSelectService,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-label="What I Build"
      className="relative bg-[#f5f5f5] pt-12 pb-24 md:pt-16 md:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-[860px] flex flex-col md:flex-row items-center justify-center gap-6 md:gap-5">
        {SERVICE_PILLARS.map((pillar, index) => (
          <motion.button
            key={pillar.id}
            type="button"
            onClick={() => onSelectService(pillar.id)}
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 46, scale: 0.94 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.95,
              delay: prefersReducedMotion ? 0 : index * 0.12,
              ease: EASE_NATURAL,
            }}
            style={{
              zIndex: index === 1 ? 20 : 10,
            }}
            className={`group relative w-[248px] sm:w-[260px] h-[264px] sm:h-[274px] rounded-[38px] bg-white service-squircle-card flex flex-col items-center justify-between py-10 px-6 text-center cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 hover:-translate-y-2 hover:z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
              pillar.rotationClass
            } ${index === 1 ? 'md:-mx-3 md:-translate-y-1' : ''}`}
          >
            {/* Soft Ambient Radial Glow beneath the circular badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[66px] left-1/2 -translate-x-1/2 w-36 h-36 rounded-full blur-2xl opacity-75 transition-opacity duration-200 group-hover:opacity-95"
              style={{
                background: `radial-gradient(circle, ${pillar.glowColor} 0%, rgba(255,255,255,0) 72%)`,
              }}
            />

            {/* Vibrant Circular Icon Badge */}
            <div
              className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
              style={{ backgroundColor: pillar.accentColor }}
            >
              {renderServiceIcon(pillar.id)}
            </div>

            {/* Two-Line Service Title */}
            <div className="relative z-10 mt-6">
              <span className="block font-display-sans font-medium text-[22px] sm:text-[23px] leading-[1.2] tracking-[-0.025em] text-[#1A1A1A]">
                {pillar.titleLine1}
              </span>
              <span className="block font-display-sans font-medium text-[22px] sm:text-[23px] leading-[1.2] tracking-[-0.025em] text-[#1A1A1A]">
                {pillar.titleLine2}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
};
