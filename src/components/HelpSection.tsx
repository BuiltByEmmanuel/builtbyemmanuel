import React from 'react';
import {
  Box,
  Cpu,
  FileText,
  Globe,
  Grid2x2,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  UserCheck,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DisciplineCategory } from '../data/portfolioData';

interface HelpSectionProps {
  onSelectCapability: (service: Exclude<DisciplineCategory, 'All'>) => void;
}

interface HelpItem {
  label: string;
  icon: React.ReactNode;
}

interface HelpColumn {
  serviceId: Exclude<DisciplineCategory, 'All'>;
  categoryLabel: string;
  badgeBg: string;
  badgeShadow: string;
  items: HelpItem[];
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

const HELP_COLUMNS: HelpColumn[] = [
  {
    serviceId: 'Interactive Frontend',
    categoryLabel: 'Interactive Frontend',
    badgeBg: 'linear-gradient(155deg, #ff7e47 0%, #ff5a1f 65%, #e6450d 100%)',
    badgeShadow: '0 6px 14px -4px rgba(255, 90, 31, 0.45)',
    items: [
      {
        label: 'Micro-Interactions',
        icon: <Box className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'Motion & Transitions',
        icon: <Sparkles className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'Live Prototypes',
        icon: <Play className="w-3.5 h-3.5 text-white fill-white" strokeWidth={2} />,
      },
      {
        label: 'App Motion Systems',
        icon: <Smartphone className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
    ],
  },
  {
    serviceId: 'Web & App Development',
    categoryLabel: 'Web & App Development',
    badgeBg: 'linear-gradient(155deg, #2ce65b 0%, #00c83c 65%, #00a930 100%)',
    badgeShadow: '0 6px 14px -4px rgba(0, 200, 60, 0.45)',
    items: [
      {
        label: 'Product Discovery',
        icon: <UserCheck className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'Full-Stack Web Apps',
        icon: <LayoutGrid className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'UI Engineering',
        icon: <Zap className="w-4 h-4 text-white fill-white" strokeWidth={1.8} />,
      },
      {
        label: 'Landing Pages',
        icon: <Globe className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'Mobile-Ready Apps',
        icon: <MonitorSmartphone className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'Conversion Flows',
        icon: <Cpu className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
    ],
  },
  {
    serviceId: 'APIs & Architecture',
    categoryLabel: 'APIs & Architecture',
    badgeBg: 'linear-gradient(155deg, #4f8dff 0%, #1e6bff 65%, #1250db 100%)',
    badgeShadow: '0 6px 14px -4px rgba(30, 107, 255, 0.45)',
    items: [
      {
        label: 'Component Libraries',
        icon: <Layers className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'Design & Code Tokens',
        icon: <SlidersHorizontal className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'API & Auth Setup',
        icon: <ShieldCheck className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'System Documentation',
        icon: <FileText className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
      {
        label: 'Scalable UI Kits',
        icon: <Grid2x2 className="w-4 h-4 text-white" strokeWidth={2.1} />,
      },
    ],
  },
];

export const HelpSection: React.FC<HelpSectionProps> = ({ onSelectCapability }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="help"
      aria-label="Here's how I can help you"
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
          className="text-center font-display-sans font-medium text-[40px] sm:text-[56px] leading-[1.04] tracking-[-0.04em] text-[#141414] mb-12 md:mb-14"
        >
          <span className="block">Here&apos;s how</span>
          <span className="block">I can help you</span>
        </motion.h2>

        {/* 3 Top-Aligned Stepped White Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {HELP_COLUMNS.map((col, colIndex) => (
            <motion.div
              key={col.serviceId}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 40, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.95,
                delay: prefersReducedMotion ? 0 : colIndex * 0.12,
                ease: EASE_NATURAL,
              }}
              className="rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.07)] border border-black/[0.03]"
            >
              <p className="text-[11.5px] font-medium text-[#8C8C8C] mb-5">
                {col.categoryLabel}
              </p>

              <ul className="space-y-4">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onSelectCapability(col.serviceId)}
                      className="group w-full flex items-center gap-3.5 text-left rounded-xl p-1 -m-1 transition-all duration-200 hover:bg-neutral-50 hover:translate-x-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                    >
                      <span
                        style={{
                          background: col.badgeBg,
                          boxShadow: `${col.badgeShadow}, inset 0 1px 1.5px rgba(255,255,255,0.45)`,
                        }}
                        className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6"
                      >
                        {item.icon}
                      </span>
                      <span className="font-display-sans font-medium text-[15px] sm:text-[15.5px] leading-[1.25] tracking-[-0.015em] text-[#1A1A1A] group-hover:text-black">
                        {item.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
