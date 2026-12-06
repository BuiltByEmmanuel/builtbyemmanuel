import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import {
  ALL_PROJECTS,
  DisciplineCategory,
  ProjectShowcaseItem,
  SERVICE_PILLARS,
} from '../data/portfolioData';
import { CONTACT_EMAIL, submitContactInquiry } from '../lib/contact';

interface ContactModalProps {
  isOpen: boolean;
  initialService?: Exclude<DisciplineCategory, 'All'>;
  onClose: () => void;
}

const SERVICE_OPTIONS: Exclude<DisciplineCategory, 'All'>[] = [
  'Web & App Development',
  'Interactive Frontend',
  'APIs & Architecture',
];

const TIMELINE_OPTIONS = ['2–4 weeks', '1–2 months', 'Ongoing retainer'];

export const ContactProjectModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialService,
  onClose,
}) => {
  const [selectedService, setSelectedService] = useState<Exclude<DisciplineCategory, 'All'>>(
    initialService ?? 'Web & App Development'
  );
  const [timeline, setTimeline] = useState<string>('1–2 months');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
      setSubmitted(true);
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

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMessage(null);
    setIsSubmitting(false);
    setName('');
    setEmail('');
    setBrief('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-[28px] bg-white p-7 sm:p-8 shadow-2xl border border-black/[0.06]">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 w-9 h-9 rounded-full flex items-center justify-center text-[#595959] hover:bg-neutral-100 hover:text-[#141414] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#00C83C]/15 text-[#00992E] flex items-center justify-center mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h3
              id="contact-modal-title"
              className="font-display-sans font-bold text-[24px] tracking-[-0.02em] text-[#141414]"
            >
              Project inquiry received
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#595959] max-w-sm mx-auto">
              Thanks, {name}. I&apos;ll review your{' '}
              <span className="font-medium text-[#141414]">{selectedService}</span> brief and reply to{' '}
              <span className="font-medium text-[#141414]">{email}</span> within one business day.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-7 btn-tactile-dark text-white rounded-full px-6 py-2.5 text-[13.5px] font-medium cursor-pointer"
            >
              Back to portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <p className="font-script italic text-[19px] text-[#525252]">
                Start a conversation
              </p>
              <h3
                id="contact-modal-title"
                className="font-display-sans font-bold text-[26px] tracking-[-0.03em] text-[#141414] leading-[1.15]"
              >
                Tell me about your product
              </h3>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#525252] mb-2">
                Focus Area
              </label>
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => {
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
                  htmlFor="inquiry-name"
                  className="block text-[12.5px] font-medium text-[#525252] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-black/10 bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-[12.5px] font-medium text-[#525252] mb-1.5"
                >
                  Work Email
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-black/10 bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-neutral-900"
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
                htmlFor="inquiry-brief"
                className="block text-[12.5px] font-medium text-[#525252] mb-1.5"
              >
                Project Goals
              </label>
              <textarea
                id="inquiry-brief"
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share your product stage, key bottlenecks, or conversion goals..."
                className="w-full rounded-xl border border-black/10 bg-[#FAFAFA] px-3.5 py-2.5 text-[14px] text-[#141414] placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-neutral-900 resize-none"
              />
            </div>

            {errorMessage && (
              <p role="alert" className="text-[13px] text-red-600 font-medium">
                {errorMessage}
              </p>
            )}

            <div className="pt-1 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2.5 rounded-full text-[13px] font-medium text-[#595959] hover:text-[#141414] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-tactile-dark group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-white text-[13.5px] font-medium cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#141414] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

interface AboutMeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartProject: () => void;
}

export const AboutMeModal: React.FC<AboutMeModalProps> = ({
  isOpen,
  onClose,
  onStartProject,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-[28px] bg-white p-7 sm:p-9 shadow-2xl border border-black/[0.06]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close about dialog"
          className="absolute right-5 top-5 w-9 h-9 rounded-full flex items-center justify-center text-[#595959] hover:bg-neutral-100 hover:text-[#141414] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="font-script italic text-[20px] text-[#525252] mb-1">
          About Emmanuel
        </p>
        <h3
          id="about-modal-title"
          className="font-display-sans font-bold text-[26px] tracking-[-0.03em] text-[#141414] leading-[1.15] pr-8"
        >
          Product-focused Full-Stack Developer behind BuiltByEmmanuel
        </h3>

        <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.65] text-[#4A4A4A]">
          <p>
            Over the past 8 years, I&apos;ve helped startups, SaaS founders, and commerce
            brands turn ambitious product ideas into fast, conversion-focused web and
            mobile applications—having shipped 60+ production projects end to end.
          </p>
          <p>
            I bridge product strategy, clean UI engineering, and scalable backend
            architecture so you never have to hand off a design and hope the build
            survives translation.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-[#F5F5F6] p-4 text-[13px]">
          <div>
            <span className="block text-[#737373] text-[11.5px] mb-1">Frontend Stack</span>
            <span className="font-medium text-[#141414]">
              React, Next.js, TypeScript, Tailwind
            </span>
          </div>
          <div>
            <span className="block text-[#737373] text-[11.5px] mb-1">Backend &amp; Data</span>
            <span className="font-medium text-[#141414]">
              Node.js, PostgreSQL, REST &amp; Realtime APIs
            </span>
          </div>
        </div>

        <div className="mt-7 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full text-[13px] font-medium text-[#595959] hover:text-[#141414] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="btn-tactile-dark group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-white text-[13.5px] font-medium cursor-pointer"
          >
            <span>Start a Project</span>
            <span className="w-7 h-7 rounded-full bg-white text-[#141414] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface AllServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (service: Exclude<DisciplineCategory, 'All'>) => void;
}

export const AllServicesModal: React.FC<AllServicesModalProps> = ({
  isOpen,
  onClose,
  onSelectService,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-services-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-7 sm:p-9 shadow-2xl border border-black/[0.06]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close services dialog"
          className="absolute right-5 top-5 w-9 h-9 rounded-full flex items-center justify-center text-[#595959] hover:bg-neutral-100 hover:text-[#141414] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="font-script italic text-[20px] text-[#525252] mb-1">
          What I Build
        </p>
        <h3
          id="all-services-title"
          className="font-display-sans font-bold text-[26px] tracking-[-0.03em] text-[#141414] leading-[1.15] pr-8"
        >
          Full-Stack Services &amp; Deliverables
        </h3>

        <div className="mt-6 space-y-4">
          {SERVICE_PILLARS.map((pillar, index) => (
            <div
              key={pillar.id}
              className="rounded-2xl bg-[#F5F5F6] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="max-w-md">
                <div className="flex items-center gap-2 text-[12px] text-[#6B6B6B] mb-1 tabular-nums">
                  <span>0{index + 1}.</span>
                  <span aria-hidden="true">·</span>
                  <span>{pillar.timeline}</span>
                </div>
                <h4 className="font-display-sans font-semibold text-[18px] text-[#141414]">
                  {pillar.id}
                </h4>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[#595959]">
                  {pillar.summary}
                </p>
                <p className="mt-2 text-[12.5px] text-[#404040]">
                  {pillar.deliverables.join(' · ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectService(pillar.id);
                }}
                className="btn-tactile-dark group inline-flex items-center gap-3 pl-4 pr-2 py-2 rounded-full text-white text-[12.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
              >
                <span>Inquire</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#141414] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface ProjectDetailModalProps {
  project: ProjectShowcaseItem | null;
  onClose: () => void;
  onStartSimilarProject: (category: Exclude<DisciplineCategory, 'All'>) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onStartSimilarProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-7 sm:p-9 shadow-2xl border border-black/[0.06]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-5 top-5 w-9 h-9 rounded-full flex items-center justify-center text-[#595959] hover:bg-neutral-100 hover:text-[#141414] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-[13px] text-[#6B6B6B] mb-2 tabular-nums">
          <span>{project.tag.replace(':', '')}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <h3
          id="project-detail-title"
          className="font-display-sans font-bold text-[28px] tracking-[-0.03em] text-[#141414] leading-[1.15] pr-10"
        >
          {project.title}
        </h3>

        <p className="mt-3 text-[15px] leading-[1.6] text-[#404040]">
          {project.summary}
        </p>

        {project.imageSrc && (
          <div className="mt-5 aspect-[16/10] w-full rounded-2xl overflow-hidden border border-black/[0.06] bg-neutral-100">
            <img
              src={project.imageSrc}
              alt={`${project.title} website preview`}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}

        <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl bg-[#F5F5F6] p-5">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="font-display-sans font-bold text-[22px] sm:text-[26px] tracking-[-0.03em] text-[#141414] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-0.5 text-[12px] text-[#666666]">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h4 className="font-display-sans font-semibold text-[14px] text-[#141414] mb-1.5">
              The Problem
            </h4>
            <p className="text-[14px] leading-[1.6] text-[#595959]">{project.challenge}</p>
          </div>
          <div>
            <h4 className="font-display-sans font-semibold text-[14px] text-[#141414] mb-1.5">
              What I Built
            </h4>
            <p className="text-[14px] leading-[1.6] text-[#595959]">{project.solution}</p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-[13px] text-[#595959]">
            <span className="font-medium text-[#141414]">Stack: </span>
            {project.stack.join(' · ')}
          </div>
          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/[0.12] text-[#141414] text-[13px] font-medium hover:bg-neutral-100 transition-colors whitespace-nowrap"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartSimilarProject(project.category);
              }}
              className="btn-tactile-dark group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-white text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Build something similar</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#141414] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface AllProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectShowcaseItem) => void;
}

export const AllProjectsModal: React.FC<AllProjectsModalProps> = ({
  isOpen,
  onClose,
  onSelectProject,
}) => {
  const [filter, setFilter] = useState<DisciplineCategory>('All');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered =
    filter === 'All'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === filter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-projects-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-7 sm:p-9 shadow-2xl border border-black/[0.06]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close projects archive"
          className="absolute right-5 top-5 w-9 h-9 rounded-full flex items-center justify-center text-[#595959] hover:bg-neutral-100 hover:text-[#141414] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="font-script italic text-[20px] text-[#525252] mb-1">
          Selected Builds
        </p>
        <h3
          id="all-projects-title"
          className="font-display-sans font-bold text-[26px] tracking-[-0.03em] text-[#141414] leading-[1.15] pr-8"
        >
          Projects BuiltByEmmanuel
        </h3>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(['All', ...SERVICE_OPTIONS] as DisciplineCategory[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                filter === option
                  ? 'bg-[#141414] text-white'
                  : 'bg-[#F2F2F3] text-[#525252] hover:text-[#141414]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectProject(project);
              }}
              className="w-full text-left rounded-2xl bg-[#F5F5F6] hover:bg-[#ECECEE] p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-2 text-[12px] text-[#6B6B6B] mb-1 tabular-nums">
                  <span>{project.tag.replace(':', '')}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.outcome}</span>
                </div>
                <h4 className="font-display-sans font-semibold text-[18px] text-[#141414]">
                  {project.title}
                </h4>
                <p className="mt-1 text-[13px] text-[#595959] line-clamp-2">
                  {project.summary}
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-white text-[#141414] flex items-center justify-center shrink-0 shadow-xs">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

