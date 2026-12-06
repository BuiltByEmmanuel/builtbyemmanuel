import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  tiltClass: string;
  avatarId: 'annette' | 'oliver' | 'daniel' | 'darrell';
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'annette',
    quote:
      '“Emmanuel truly understands how to turn complex ideas into fast, intuitive web products. Working with him was seamless and inspiring.”',
    name: 'Annette Black',
    role: 'CEO at Sergio',
    tiltClass: 'md:-rotate-[2.5deg]',
    avatarId: 'annette',
  },
  {
    id: 'oliver',
    quote:
      '“Consistently ships full-stack products that feel thoughtful and refined. His ability to simplify technical complexity is genuinely impressive.”',
    name: 'Oliver Hayes',
    role: 'COO at Arvento',
    tiltClass: 'md:rotate-[2.3deg] md:translate-y-1',
    avatarId: 'oliver',
  },
  {
    id: 'daniel',
    quote:
      '“Emmanuel has a rare talent for translating bold ideas into clean, polished apps. Every step of the build felt effortless.”',
    name: 'Daniel Reed',
    role: 'Creative Director at Lumora',
    tiltClass: 'md:rotate-[2.1deg]',
    avatarId: 'daniel',
  },
  {
    id: 'darrell',
    quote:
      '“Working with Emmanuel was refreshing — his engineering precision and eye for detail made every feature shine. He was a joy to work with.”',
    name: 'Darrell Steward',
    role: 'CEO at Velo',
    tiltClass: 'md:-rotate-[2.3deg] md:translate-y-1',
    avatarId: 'darrell',
  },
];

const renderAvatar = (avatarId: TestimonialItem['avatarId'], name: string) => {
  if (avatarId === 'annette') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" role="img" aria-label={name}>
        <defs>
          <linearGradient id="bg-annette" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8a7967" />
            <stop offset="100%" stopColor="#3c332b" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="url(#bg-annette)" />
        <path d="M10 64 C12 46, 22 42, 32 42 C42 42, 52 46, 54 64 Z" fill="#1e1b18" />
        <path d="M18 32 C17 17, 24 11, 33 11 C42 11, 47 18, 46 33 C46 39, 43 44, 40 46 L24 46 C20 44, 18 38, 18 32 Z" fill="#2c221d" />
        <ellipse cx="32" cy="29" rx="10" ry="12" fill="#e5c1a8" />
        <path d="M21 25 C22 15, 30 12, 40 16 C43 18, 44 24, 43 30 C41 24, 37 21, 32 21 C27 21, 23 23, 21 25 Z" fill="#2b211c" />
        <path d="M27 28.5 Q29 27.5 31 28.5 M34 28.5 Q36 27.5 38 28.5" stroke="#2c221d" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M29.5 34.5 Q32 36 34.5 34.5" stroke="#9e5a47" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (avatarId === 'oliver') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" role="img" aria-label={name}>
        <defs>
          <linearGradient id="bg-oliver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d8b989" />
            <stop offset="60%" stopColor="#7a8c7b" />
            <stop offset="100%" stopColor="#323b34" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="url(#bg-oliver)" />
        <circle cx="14" cy="14" r="9" fill="#f7e2b2" opacity="0.45" />
        <circle cx="52" cy="18" r="10" fill="#f3d69d" opacity="0.35" />
        <path d="M8 64 C11 45, 22 41, 32 41 C42 41, 53 45, 56 64 Z" fill="#182226" />
        <path d="M26 42 L32 52 L38 42 Z" fill="#d49e46" opacity="0.85" />
        <ellipse cx="32" cy="28" rx="9.5" ry="11.5" fill="#e8c3a5" />
        <path d="M22 25 C22 15, 29 12, 37 14 C42 15, 43 21, 42 26 C39 21, 35 20, 30 20 C26 20, 23 22, 22 25 Z" fill="#3b2c22" />
        <path d="M27 27.5 Q29 26.8 30.5 27.5 M34 27.5 Q35.5 26.8 37.5 27.5" stroke="#2f241c" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M29 33.5 Q32 35.5 35 33.5" stroke="#8a5642" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (avatarId === 'daniel') {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" role="img" aria-label={name}>
        <defs>
          <linearGradient id="bg-daniel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6bb4e8" />
            <stop offset="100%" stopColor="#b9dff7" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="url(#bg-daniel)" />
        <path d="M8 64 C10 46, 21 41, 32 41 C43 41, 54 46, 56 64 Z" fill="#3a638c" />
        <path d="M25 42 L32 55 L39 42 Z" fill="#f5f5f5" />
        <ellipse cx="32" cy="28" rx="9.5" ry="11.5" fill="#ebc5a9" />
        <path d="M22 23 C22 14, 29 11, 37 13 C42 15, 43 20, 42 24 C38 19, 31 18, 22 23 Z" fill="#2c241f" />
        <rect x="23.5" y="24.5" width="7.5" height="4.8" rx="1.6" fill="#18181b" />
        <rect x="33" y="24.5" width="7.5" height="4.8" rx="1.6" fill="#18181b" />
        <path d="M31 26.5 H33" stroke="#18181b" strokeWidth="1.3" />
        <path d="M28.5 34 Q32 36.2 35.5 34" stroke="#8d5746" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full" role="img" aria-label={name}>
      <rect width="64" height="64" fill="#eceef1" />
      <path d="M9 64 C12 46, 22 42, 32 42 C42 42, 52 46, 55 64 Z" fill="#1f252d" />
      <ellipse cx="32" cy="28" rx="9.5" ry="11.5" fill="#e9c4ad" />
      <path d="M22 25 C22 15, 28 12, 36 13 C41 14, 43 20, 42 25 C39 20, 34 19, 29 19 C25 19, 23 21, 22 25 Z" fill="#222328" />
      <path d="M27.5 27.8 Q29 27 30.5 27.8 M33.5 27.8 Q35 27 36.5 27.8" stroke="#222328" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M29 33.8 Q32 35.6 35 33.8" stroke="#996455" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const TestimonialsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      aria-label="Client feedback that inspires"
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

      <div className="relative z-10 mx-auto max-w-[780px]">
        {/* Centered 2-Line Display Heading */}
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-display-sans font-semibold text-[40px] sm:text-[56px] leading-[1.04] tracking-[-0.04em] text-[#141414] mb-12 md:mb-16"
        >
          <span className="block">Client&apos;s</span>
          <span className="block">Feedback that inspires</span>
        </motion.h2>

        {/* 2x2 Tilted Editorial Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {TESTIMONIALS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: index % 2 === 0 ? -48 : 48, y: 24 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.95,
                delay: prefersReducedMotion ? 0 : Math.floor(index / 2) * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`${item.tiltClass} rounded-[24px] bg-white p-7 sm:p-8 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.08)] border border-black/[0.03] flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 hover:-translate-y-1.5`}
            >
              <p className="font-display-sans font-normal text-[14.5px] sm:text-[15.5px] leading-[1.52] tracking-[-0.015em] text-[#2A2A2A]">
                {item.quote}
              </p>

              <div className="mt-7 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 ring-1 ring-black/[0.06] bg-neutral-100">
                  {renderAvatar(item.avatarId, item.name)}
                </div>
                <div>
                  <h3 className="font-display-sans font-medium text-[14.5px] leading-[1.2] tracking-[-0.015em] text-[#141414]">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-[#8C8C8C] font-normal">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
