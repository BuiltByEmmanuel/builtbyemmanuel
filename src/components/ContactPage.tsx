import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Clock, Globe2, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DisciplineCategory } from '../data/portfolioData';
import { CONTACT_EMAIL, submitContactInquiry } from '../lib/contact';
import { EMMANUEL_PORTRAIT_SRC } from './AboutPortraitArtwork';

interface ContactPageProps {
  initialService?: Exclude<DisciplineCategory, 'All'>;
}

const FOCUS_OPTIONS: Exclude<DisciplineCategory, 'All'>[] = [
  'Web & App Development',
  'Interactive Frontend',
  'APIs & Architecture',
];

const TIMELINE_OPTIONS = ['2–4 weeks', '1–2 months', 'Ongoing retainer'];

export const ContactPage: React.FC<ContactPageProps> = ({ initialService }) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedService, setSelectedService] = useState<Exclude<DisciplineCategory, 'All'>>(
    initialService ?? 'Web & App Development'
  );
  const [timeline, setTimeline] = useState('1–2 months');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      await submitContactInquiry({
        name,
        email,
        service: selectedService,
        timeline,
        brief,
      });
      setSubmitted({ name: name.trim(), email: email.trim() });
      setName('');
      setEmail('');
      setBrief('');
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : `Failed to send. You can also email ${CONTACT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Contact BuiltByEmmanuel"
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
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-14"
        >
          <p className="font-script italic text-[19px] sm:text-[22px] text-[#2E2E2E] mb-2">
            Start a conversation
          </p>
          <h1 className="font-display-sans font-semibold text-[42px] sm:text-[58px] leading-[1.04] tracking-[-0.04em] text-[#141414]">
            <span className="block">Let&apos;s make your product</span>
            <span className="block">shine bright</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
          {/* Left Availability & Direct Info Cards */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -42 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 space-y-6"
          >
            <div className="rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.06)] border border-black/[0.03] space-y-5">
              <div className="flex items-center gap-3.5 pb-4 border-b border-black/[0.06]">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#F5F5F7] ring-1 ring-black/[0.08] shrink-0">
                  <img
                    src={EMMANUEL_PORTRAIT_SRC}
                    alt="Emmanuel, Full-Stack Developer"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h2 className="font-display-sans font-semibold text-[16px] tracking-[-0.02em] text-[#141414]">
                    Emmanuel
                  </h2>
                  <p className="text-[12.5px] text-[#595959]">Full-Stack Web &amp; App Developer</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#F5F5F6] flex items-center justify-center shrink-0 text-[#141414]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[12px] text-[#8C8C8C]">Availability</p>
                  <p className="text-[13.5px] font-medium text-[#141414]">
                    Open for new builds
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#F5F5F6] flex items-center justify-center shrink-0 text-[#141414]">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[12px] text-[#8C8C8C]">Response Time</p>
                  <p className="text-[13.5px] font-medium text-[#141414]">
                    Within 1 business day
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-[#F5F5F6] flex items-center justify-center shrink-0 text-[#141414]">
                  <Globe2 className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[12px] text-[#8C8C8C]">Working Style</p>
                  <p className="text-[13.5px] font-medium text-[#141414]">
                    Remote, Worldwide
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 42 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: prefersReducedMotion ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-8 rounded-[24px] bg-white p-7 sm:p-9 shadow-[0_22px_54px_-14px_rgba(0,0,0,0.08)] border border-black/[0.03]"
          >
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#00C83C]/15 text-[#00992E] flex items-center justify-center mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-display-sans font-semibold text-[24px] tracking-[-0.02em] text-[#141414]">
                  Project brief received
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#595959] max-w-sm mx-auto">
                  Thanks, {submitted.name}. I&apos;ll review your{' '}
                  <span className="font-medium text-[#141414]">{selectedService}</span> notes and reply to{' '}
                  <span className="font-medium text-[#141414]">{submitted.email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 text-[13px] font-medium text-[#141414] underline underline-offset-4 hover:text-black cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[12.5px] font-medium text-[#525252] mb-2">
                    Focus Area
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {FOCUS_OPTIONS.map((service) => {
                      const active = selectedService === service;
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#141414] text-white'
                              : 'bg-[#F2F2F3] text-[#525252] hover:text-[#141414]'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-page-name"
                      className="block text-[12.5px] font-medium text-[#525252] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-page-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-full border border-black/[0.08] bg-white px-5 py-3 text-[13.5px] text-[#141414] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-page-email"
                      className="block text-[12.5px] font-medium text-[#525252] mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-page-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-full border border-black/[0.08] bg-white px-5 py-3 text-[13.5px] text-[#141414] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-medium text-[#525252] mb-2">
                    Target Timeline
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINE_OPTIONS.map((item) => {
                      const active = timeline === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTimeline(item)}
                          className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#141414] text-white'
                              : 'bg-[#F2F2F3] text-[#525252] hover:text-[#141414]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-page-brief"
                    className="block text-[12.5px] font-medium text-[#525252] mb-1.5"
                  >
                    Project Goals
                  </label>
                  <textarea
                    id="contact-page-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your product stage, scope, or timeline goals..."
                    className="w-full rounded-[20px] border border-black/[0.08] bg-white px-5 py-4 text-[13.5px] text-[#141414] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-2 focus:ring-neutral-900 resize-y min-h-[120px]"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-[13px] text-red-600 font-medium">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-tactile-dark group w-full rounded-full py-3.5 px-6 text-white text-[14px] font-medium flex items-center justify-center gap-3.5 cursor-pointer transition-transform duration-150 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <span className="w-7 h-7 rounded-full bg-white text-[#141414] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
