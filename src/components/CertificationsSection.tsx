import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface CertificationsSectionProps {
  onOpenAboutModal: () => void;
}

interface CertificateItem {
  title: string;
  issued: string;
  color: string;
  mark: 'switch' | 'wave' | 'ribbon';
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

const CERTIFICATES: CertificateItem[] = [
  {
    title: 'Full-Stack Web Certificate',
    issued: 'Issued Jan 2025',
    color: '#FF5A1F',
    mark: 'switch',
  },
  {
    title: 'React & TypeScript Certificate',
    issued: 'Issued Nov 2024',
    color: '#00C83C',
    mark: 'wave',
  },
  {
    title: 'Interactive Motion UI Certificate',
    issued: 'Issued Sep 2024',
    color: '#1E6BFF',
    mark: 'ribbon',
  },
  {
    title: 'Cloud & APIs Certificate',
    issued: 'Issued Jun 2024',
    color: '#1E6BFF',
    mark: 'switch',
  },
  {
    title: 'Database Systems Certificate',
    issued: 'Issued Mar 2024',
    color: '#FF5A1F',
    mark: 'ribbon',
  },
  {
    title: 'Web Performance Certificate',
    issued: 'Issued Jan 2024',
    color: '#00C83C',
    mark: 'wave',
  },
];

const renderCertificateMark = (mark: CertificateItem['mark'], color: string) => {
  if (mark === 'switch') {
    return (
      <svg
        viewBox="0 0 36 28"
        className="w-8 h-6"
        fill={color}
        aria-hidden="true"
      >
        <path d="M2 10.5 11.5 2v4.8h12.8l-5.8 6.4H2v-2.7Zm32 7L24.5 26v-4.8H11.7l5.8-6.4H34v2.7Z" />
      </svg>
    );
  }

  if (mark === 'wave') {
    return (
      <svg
        viewBox="0 0 36 28"
        className="w-8 h-6"
        fill="none"
        stroke={color}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 22c3.2-7.5 6.8-13 12.2-13 3.4 0 5.1 2.4 4.1 5.8-.9 3.1 2 4.9 5.7 2.8" />
        <path d="M5 12.2C7.8 8.6 11.4 6.5 15.6 6.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 28"
      className="w-8 h-6"
      fill="none"
      stroke={color}
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 22.5V6.5l8.8 11.2 8.8-11.2v16" />
      <path d="M22.6 6.5h6.6v16" />
    </svg>
  );
};

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onOpenAboutModal,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      aria-label="Certified in what I love"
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
        {/* Section Title + Script Tagline entering from opposite sides */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6 mb-10 md:mb-12">
          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -64 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1, ease: EASE_NATURAL }}
            className="font-display-sans font-medium text-[44px] sm:text-[62px] leading-[1.02] tracking-[-0.04em] text-[#141414]"
          >
            <span className="block">Certified</span>
            <span className="block">in what I love</span>
          </motion.h2>
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 64 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1, delay: 0.08, ease: EASE_NATURAL }}
            className="font-script italic text-[17px] sm:text-[19px] leading-[1.2] text-[#2E2E2E] sm:pb-1.5"
          >
            <span className="block">Certified credentials</span>
            <span className="block">that back my skill and work</span>
          </motion.p>
        </div>

        {/* 3x2 Full-Stack Credential Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, index) => (
            <motion.button
              key={cert.title}
              type="button"
              onClick={onOpenAboutModal}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 34, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.85,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: EASE_NATURAL,
              }}
              className="group w-full min-h-[196px] sm:min-h-[212px] rounded-[24px] bg-white p-7 sm:p-8 text-left shadow-[0_18px_44px_-14px_rgba(0,0,0,0.07)] border border-black/[0.03] flex flex-col justify-between cursor-pointer transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <div>
                <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 origin-left">
                  {renderCertificateMark(cert.mark, cert.color)}
                </div>

                <h3 className="mt-5 font-display-sans font-medium text-[17px] sm:text-[18px] leading-[1.25] tracking-[-0.02em] text-[#141414]">
                  {cert.title}
                </h3>
              </div>

              <p className="mt-8 text-[11.5px] text-[#8C8C8C] font-normal">
                {cert.issued}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
