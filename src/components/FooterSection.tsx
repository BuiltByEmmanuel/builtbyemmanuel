import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { AppPage } from '../App';

interface FooterSectionProps {
  onNavigatePage: (page: AppPage) => void;
  compact?: boolean;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onNavigatePage,
  compact = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmittedName(name.trim());
    setSubmittedEmail(email.trim());
    setName('');
    setEmail('');
    setMessage('');
  };

  if (compact) {
    return (
      <footer
        aria-label="Footer navigation"
        className="relative bg-[#f5f5f5] py-12 px-4 sm:px-6 overflow-hidden border-t border-black/[0.05]"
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

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-[920px] flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="font-display-sans font-medium text-[14px] tracking-[-0.015em] text-[#141414]">
            &copy;2026. BuiltByEmmanuel
          </p>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-[13px] text-[#595959]">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="hover:text-[#141414] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('projects')}
              className="hover:text-[#141414] transition-colors cursor-pointer"
            >
              Works
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('services')}
              className="hover:text-[#141414] transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('about')}
              className="hover:text-[#141414] transition-colors cursor-pointer"
            >
              About Me
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-9 h-9 rounded-full bg-white border border-black/[0.06] text-[#141414] flex items-center justify-center transition-colors hover:bg-neutral-100"
            >
              <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full bg-white border border-black/[0.06] text-[#141414] flex items-center justify-center transition-colors hover:bg-neutral-100"
            >
              <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.94c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-white border border-black/[0.06] text-[#141414] flex items-center justify-center transition-colors hover:bg-neutral-100"
            >
              <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
          </div>
        </motion.div>
      </footer>
    );
  }

  return (
    <footer
      id="contact"
      aria-label="Let's make your product shine bright"
      className="relative bg-[#f5f5f5] pt-12 pb-20 md:pt-16 md:pb-24 px-4 sm:px-6 overflow-hidden"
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
          transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-display-sans font-semibold text-[40px] sm:text-[56px] leading-[1.04] tracking-[-0.04em] text-[#141414] mb-12 md:mb-14"
        >
          <span className="block">Let&apos;s make your product</span>
          <span className="block">shine bright</span>
        </motion.h2>

        {/* Footer Split Grid: Left Social + Links + Copyright | Right Connect Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-7 items-stretch">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 flex flex-col justify-between gap-10"
          >
            {/* Social Media Card */}
            <div className="rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.06)] border border-black/[0.03]">
              <h3 className="font-display-sans font-medium text-[18px] sm:text-[19px] tracking-[-0.02em] text-[#141414] mb-5">
                Social Media
              </h3>

              <div className="flex items-center gap-3">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="w-11 h-11 rounded-full bg-[#F5F5F6] text-[#141414] flex items-center justify-center transition-all duration-200 hover:bg-[#EAEAEB] hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[16px] h-[16px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                  </svg>
                </a>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full bg-[#F5F5F6] text-[#141414] flex items-center justify-center transition-all duration-200 hover:bg-[#EAEAEB] hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[18px] h-[18px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.94c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
                  </svg>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full bg-[#F5F5F6] text-[#141414] flex items-center justify-center transition-all duration-200 hover:bg-[#EAEAEB] hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[17px] h-[17px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Bottom Navigation Links + Copyright */}
            <div className="px-1 flex flex-col gap-8">
              <nav aria-label="Footer Navigation" className="flex flex-col items-start gap-2.5 text-[12.5px] text-[#595959]">
                <button
                  type="button"
                  onClick={() => onNavigatePage('projects')}
                  className="hover:text-[#141414] transition-colors cursor-pointer"
                >
                  Works
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('services')}
                  className="hover:text-[#141414] transition-colors cursor-pointer"
                >
                  Services
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="hover:text-[#141414] transition-colors cursor-pointer"
                >
                  About Me
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="hover:text-[#141414] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </nav>

              <p className="font-display-sans font-medium text-[14px] tracking-[-0.015em] text-[#141414]">
                &copy;2026. BuiltByEmmanuel
              </p>
            </div>
          </motion.div>

          {/* Right Column: Let's Connect Form Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-8 rounded-[24px] bg-white p-7 sm:p-9 shadow-[0_22px_54px_-14px_rgba(0,0,0,0.08)] border border-black/[0.03]"
          >
            {submittedName ? (
              <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center py-6">
                <div className="w-12 h-12 rounded-full bg-[#00C83C]/15 text-[#00992E] flex items-center justify-center mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display-sans font-semibold text-[22px] tracking-[-0.02em] text-[#141414]">
                  Message received
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#595959] max-w-sm">
                  Thanks, {submittedName}. I&apos;ll get back to you at{' '}
                  <span className="font-medium text-[#141414]">{submittedEmail}</span> within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedName(null);
                    setSubmittedEmail(null);
                  }}
                  className="mt-6 text-[13px] font-medium text-[#141414] underline underline-offset-4 hover:text-black cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display-sans font-medium text-[20px] sm:text-[22px] tracking-[-0.025em] text-[#141414] mb-5">
                  Let&apos;s connect
                </h3>

                <div>
                  <label htmlFor="footer-name" className="sr-only">
                    Enter your name
                  </label>
                  <input
                    id="footer-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-full border border-black/[0.08] bg-white px-5 py-3.5 text-[13.5px] text-[#141414] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label htmlFor="footer-email" className="sr-only">
                    Enter your email
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-black/[0.08] bg-white px-5 py-3.5 text-[13.5px] text-[#141414] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label htmlFor="footer-message" className="sr-only">
                    How can I help you?
                  </label>
                  <textarea
                    id="footer-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can I help you?"
                    className="w-full rounded-[20px] border border-black/[0.08] bg-white px-5 py-4 text-[13.5px] text-[#141414] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-neutral-900 resize-y min-h-[116px]"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="btn-tactile-dark group w-full rounded-full py-3.5 px-6 text-white text-[14px] font-medium flex items-center justify-center gap-3.5 cursor-pointer transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  >
                    <span>Send Message</span>
                    <span className="w-7 h-7 rounded-full bg-white text-[#141414] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
