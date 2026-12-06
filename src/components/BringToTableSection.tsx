import React from 'react';
import { ArrowRight, Wrench } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DisciplineCategory } from '../data/portfolioData';

interface BringToTableSectionProps {
  onSelectService: (service: Exclude<DisciplineCategory, 'All'>) => void;
  onOpenAllServices: () => void;
  ctaLabel?: string;
}

interface TableColumn {
  serviceId: Exclude<DisciplineCategory, 'All'>;
  titleLine1: string;
  titleLine2: string;
  gradient: string;
  borderColor: string;
  shadowColor: string;
  iconType: 'pen' | 'cards' | 'wrench';
  items: string[];
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

const COLUMNS: TableColumn[] = [
  {
    serviceId: 'Web & App Development',
    titleLine1: 'Full-Stack',
    titleLine2: 'Engineering',
    gradient: 'linear-gradient(155deg, #32eb62 0%, #00c83c 48%, #00a930 100%)',
    borderColor: 'rgba(0, 165, 45, 0.45)',
    shadowColor: '0 24px 44px -14px rgba(0, 200, 60, 0.34)',
    iconType: 'pen',
    items: [
      'End-to-End Web Apps',
      'React & Next.js Builds',
      'Node.js & REST APIs',
      'Database Architecture',
      'Production Deployment',
    ],
  },
  {
    serviceId: 'Interactive Frontend',
    titleLine1: 'Product &',
    titleLine2: 'UI Craft',
    gradient: 'linear-gradient(155deg, #ff8652 0%, #ff5a1f 48%, #e4460d 100%)',
    borderColor: 'rgba(220, 65, 10, 0.45)',
    shadowColor: '0 24px 44px -14px rgba(255, 90, 31, 0.34)',
    iconType: 'cards',
    items: [
      'Conversion-Focused UI',
      'Interactive Prototypes',
      '60fps Micro-Interactions',
      'Responsive Design',
      'User Flow Optimization',
    ],
  },
  {
    serviceId: 'APIs & Architecture',
    titleLine1: 'Tech Stack',
    titleLine2: '& Tooling',
    gradient: 'linear-gradient(155deg, #528fff 0%, #1e6bff 48%, #1452d8 100%)',
    borderColor: 'rgba(20, 82, 216, 0.45)',
    shadowColor: '0 24px 44px -14px rgba(30, 107, 255, 0.32)',
    iconType: 'wrench',
    items: [
      'TypeScript & React',
      'Tailwind CSS & Motion',
      'PostgreSQL & Prisma',
      'Auth & Stripe Billing',
      'Git, CI/CD & Cloud',
    ],
  },
];

const renderCardIcon = (iconType: TableColumn['iconType']) => {
  if (iconType === 'pen') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-[#141414]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"
          fill="currentColor"
          stroke="none"
        />
        <path d="M14 6l4 4" stroke="#ffffff" strokeWidth="1.6" />
        <path d="M12 20h9" />
      </svg>
    );
  }

  if (iconType === 'cards') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-[#141414]"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="4" y="5" width="9.5" height="14" rx="2.2" />
        <path
          d="M15.6 6.8a1.2 1.2 0 0 1 1.4 1.18v8.04a1.2 1.2 0 0 1-1.4 1.18V6.8Z"
          opacity="0.78"
        />
        <path
          d="M18.8 8.6a1.1 1.1 0 0 1 1.2 1.09v4.62a1.1 1.1 0 0 1-1.2 1.09V8.6Z"
          opacity="0.52"
        />
      </svg>
    );
  }

  return <Wrench className="w-5 h-5 text-[#141414] fill-[#141414]" aria-hidden="true" />;
};

export const BringToTableSection: React.FC<BringToTableSectionProps> = ({
  onSelectService,
  onOpenAllServices,
  ctaLabel = 'All Services',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      aria-label="What I bring to the table"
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

      <div className="relative z-10 mx-auto max-w-[900px]">
        {/* Centered Heading */}
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, ease: EASE_NATURAL }}
          className="text-center font-display-sans font-medium text-[40px] sm:text-[54px] leading-[1.04] tracking-[-0.04em] text-[#141414] mb-12 md:mb-14"
        >
          <span className="block">What I</span>
          <span className="block">bring to the table</span>
        </motion.h2>

        {/* 3 Colored Tactile Cards + Skill Lists */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {COLUMNS.map((col, colIndex) => (
            <motion.div
              key={col.titleLine1}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 42, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.95,
                delay: prefersReducedMotion ? 0 : colIndex * 0.12,
                ease: EASE_NATURAL,
              }}
              className="flex flex-col"
            >
              {/* Tactile Glossy Colored Card */}
              <button
                type="button"
                onClick={() => onSelectService(col.serviceId)}
                style={{
                  background: col.gradient,
                  borderColor: col.borderColor,
                  boxShadow: `${col.shadowColor}, inset 0 2px 3px rgba(255, 255, 255, 0.48)`,
                }}
                className="group relative h-[220px] sm:h-[234px] w-full rounded-[24px] border p-6 sm:p-7 flex flex-col justify-between text-left overflow-hidden cursor-pointer transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                {/* Subtle Soft Top-Left Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -left-10 w-44 h-44 rounded-full bg-white/25 blur-2xl transition-transform duration-500 group-hover:scale-125"
                />

                {/* Crisp White Circular Icon Badge */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  {renderCardIcon(col.iconType)}
                </div>

                {/* Two-Line White Card Title */}
                <div className="relative z-10">
                  <span className="block font-display-sans font-medium text-[22px] sm:text-[24px] leading-[1.18] tracking-[-0.025em] text-white">
                    {col.titleLine1}
                  </span>
                  <span className="block font-display-sans font-medium text-[22px] sm:text-[24px] leading-[1.18] tracking-[-0.025em] text-white">
                    {col.titleLine2}
                  </span>
                </div>
              </button>

              {/* Bullet List Directly Beneath Each Card */}
              <ul className="mt-6 pl-2 space-y-2.5 text-[13.5px] sm:text-[14px] text-[#333333] font-normal">
                {col.items.map((item, itemIdx) => (
                  <motion.li
                    key={item}
                    initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.6,
                      delay: prefersReducedMotion ? 0 : colIndex * 0.1 + itemIdx * 0.05 + 0.15,
                      ease: EASE_NATURAL,
                    }}
                    className="flex items-center gap-2.5"
                  >
                    <span
                      className="w-1 h-1 rounded-full bg-[#262626] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Prompt + All Services CTA */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, delay: 0.1, ease: EASE_NATURAL }}
          className="mt-16 md:mt-20 text-center"
        >
          <p className="font-display-sans font-medium text-[21px] sm:text-[25px] leading-[1.32] tracking-[-0.025em] text-[#141414]">
            <span className="block">Have an idea?</span>
            <span className="block">Let&apos;s bring it to Digital life</span>
          </p>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onOpenAllServices}
              className="btn-tactile-dark group inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full text-white text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <span>{ctaLabel}</span>
              <span className="w-8 h-8 rounded-full bg-white text-[#141414] flex items-center justify-center">
                <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
