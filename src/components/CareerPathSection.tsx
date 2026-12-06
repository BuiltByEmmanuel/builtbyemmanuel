import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface CareerPathSectionProps {
  onOpenAboutModal: () => void;
}

interface CareerRole {
  role: string;
  period: string;
  location: string;
  employmentType: string;
  stepOffsetClass: string;
  badgeBg: string;
  badgeShadow: string;
  markType: 'orange' | 'green' | 'blue';
}

interface CareerStat {
  label: string;
  value: string;
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

const CAREER_ROLES: CareerRole[] = [
  {
    role: 'Senior Full-Stack Engineer',
    period: 'June 24 – Present',
    location: 'Remote, Worldwide',
    employmentType: 'Full-Time',
    stepOffsetClass: 'md:mt-0',
    badgeBg: 'linear-gradient(155deg, #ff7e47 0%, #ff5a1f 65%, #e6450d 100%)',
    badgeShadow: '0 8px 18px -5px rgba(255, 90, 31, 0.45)',
    markType: 'orange',
  },
  {
    role: 'Lead Product Engineer',
    period: 'May 21 – May 24',
    location: 'London, UK',
    employmentType: 'Full-Time',
    stepOffsetClass: 'md:mt-20',
    badgeBg: 'linear-gradient(155deg, #2ce65b 0%, #00c83c 65%, #00a930 100%)',
    badgeShadow: '0 8px 18px -5px rgba(0, 200, 60, 0.45)',
    markType: 'green',
  },
  {
    role: 'Full-Stack Developer',
    period: 'Jan 18 – Apr 21',
    location: 'Austin, USA',
    employmentType: 'Full-Time',
    stepOffsetClass: 'md:mt-40',
    badgeBg: 'linear-gradient(155deg, #4f8dff 0%, #1e6bff 65%, #1250db 100%)',
    badgeShadow: '0 8px 18px -5px rgba(30, 107, 255, 0.45)',
    markType: 'blue',
  },
];

const CAREER_STATS: CareerStat[] = [
  {
    label: 'Websites & Apps Shipped',
    value: '60+',
  },
  {
    label: 'Interactive Projects',
    value: '35+',
  },
  {
    label: 'Systems Built',
    value: '20+',
  },
];

const renderRoleMark = (markType: CareerRole['markType']) => {
  if (markType === 'orange') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 16.5C8.2 12 10.2 8.5 13.5 8.5c2 0 3 1.4 2.4 3.4-.5 1.8 1.2 2.8 3.1 1.6" />
        <path d="M6 10.5c1.6-2 3.8-3 6-3" />
      </svg>
    );
  }

  if (markType === 'green') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-white"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M7.2 9.4 11.4 6v2.2h4.2l-2.6 2.8H7.2V9.4Zm9.6 5.2L12.6 18v-2.2H8.4l2.6-2.8h5.8v1.6Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.5 16.5V7.8l5 6.4 5-6.4v8.7" />
    </svg>
  );
};

export const CareerPathSection: React.FC<CareerPathSectionProps> = ({
  onOpenAboutModal,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="career"
      aria-label="The path I've taken in my career"
      className="relative bg-[#f5f5f5] pt-10 pb-24 md:pt-14 md:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      {/* Continuing Architectural Vertical Grid Lines */}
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
        {/* Centered 2-Line Display Heading */}
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, ease: EASE_NATURAL }}
          className="text-center font-display-sans font-medium text-[40px] sm:text-[56px] leading-[1.04] tracking-[-0.04em] text-[#141414] mb-12 md:mb-16"
        >
          <span className="block">The path</span>
          <span className="block">I&apos;ve taken in my career</span>
        </motion.h2>

        {/* 3 Stepped White Career Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {CAREER_ROLES.map((item, index) => (
            <motion.button
              key={item.role}
              type="button"
              onClick={onOpenAboutModal}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 48, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.95,
                delay: prefersReducedMotion ? 0 : index * 0.14,
                ease: EASE_NATURAL,
              }}
              className={`${item.stepOffsetClass} group w-full rounded-[24px] bg-white p-6 sm:p-7 text-left shadow-[0_18px_44px_-14px_rgba(0,0,0,0.07)] border border-black/[0.03] cursor-pointer transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2`}
            >
              <div
                style={{
                  background: item.badgeBg,
                  boxShadow: `${item.badgeShadow}, inset 0 1.5px 2px rgba(255,255,255,0.45)`,
                }}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
              >
                {renderRoleMark(item.markType)}
              </div>

              <h3 className="mt-5 font-display-sans font-medium text-[17px] sm:text-[18px] leading-[1.25] tracking-[-0.02em] text-[#141414]">
                {item.role}
              </h3>

              <p className="mt-1 text-[12px] text-[#7A7A7A] font-normal">
                {item.period}
              </p>

              <div className="mt-11 flex items-center justify-between gap-2 text-[11px] text-[#8C8C8C]">
                <span>{item.location}</span>
                <span aria-hidden="true" className="text-[#C4C4C4]">
                  •
                </span>
                <span>{item.employmentType}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Bottom 3 Soft White Circular Stat Domes */}
        <div className="mt-20 md:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {CAREER_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 32, scale: 0.9 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.95,
                delay: prefersReducedMotion ? 0 : index * 0.12,
                ease: EASE_NATURAL,
              }}
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 255, 255, 0) 6%, rgba(255, 255, 255, 0.72) 48%, rgba(255, 255, 255, 1) 100%)',
              }}
              className="mx-auto w-[230px] h-[230px] sm:w-[250px] sm:h-[250px] rounded-full flex flex-col items-center justify-center text-center px-5 shadow-[0_24px_44px_-28px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="text-[11.5px] font-medium text-[#7A7A7A] mb-1.5">
                {stat.label}
              </span>
              <span className="font-display-sans font-semibold text-[46px] sm:text-[54px] leading-none tracking-[-0.04em] text-[#141414]">
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
