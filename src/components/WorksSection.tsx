import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { FEATURED_PROJECTS, ProjectShowcaseItem } from '../data/portfolioData';
import { ProjectMockupArtwork } from './ProjectMockupArtwork';

interface WorksSectionProps {
  onOpenProject: (project: ProjectShowcaseItem) => void;
  onOpenAllProjects: () => void;
}

const EASE_NATURAL = [0.22, 1, 0.36, 1] as const;

export const WorksSection: React.FC<WorksSectionProps> = ({
  onOpenProject,
  onOpenAllProjects,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-label="Best Works"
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
        {/* Section Heading + Script Tagline entering from opposite sides */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6 mb-10 md:mb-12">
          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -64 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1, ease: EASE_NATURAL }}
            className="font-display-sans font-medium text-[44px] sm:text-[60px] leading-[1.02] tracking-[-0.04em] text-[#141414]"
          >
            <span className="block">Take a look</span>
            <span className="block">at my best works</span>
          </motion.h2>
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 64 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1, delay: 0.08, ease: EASE_NATURAL }}
            className="font-script italic text-[17px] sm:text-[19px] leading-[1.2] text-[#2E2E2E] sm:pb-1.5"
          >
            <span className="block">Some of</span>
            <span className="block">my favourite projects</span>
          </motion.p>
        </div>

        {/* 2x2 Vibrant Gradient Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project)}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 44, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.95,
                delay: prefersReducedMotion ? 0 : index * 0.1,
                ease: EASE_NATURAL,
              }}
              style={{
                background: project.gradient,
                boxShadow: `${project.shadowColor}, inset 0 1.5px 2px rgba(255, 255, 255, 0.38)`,
              }}
              className="group rounded-[26px] p-4 sm:p-5 text-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              {/* Inner Hardware / UI Preview Frame */}
              <div className="aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-white shadow-sm">
                <div className="w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                  <ProjectMockupArtwork
                    variant={project.variant}
                    imageSrc={project.imageSrc}
                    title={project.title}
                  />
                </div>
              </div>

              {/* Bottom Category & Project Title */}
              <div className="mt-4 px-1 flex items-baseline gap-2 text-white">
                <span className="text-[12.5px] font-normal text-white/85">
                  {project.tag}
                </span>
                <span className="font-display-sans font-semibold text-[21px] sm:text-[23px] tracking-[-0.025em]">
                  {project.title}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Centered Bottom CTA */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, delay: 0.12, ease: EASE_NATURAL }}
          className="mt-12 md:mt-14 flex justify-center"
        >
          <button
            type="button"
            onClick={onOpenAllProjects}
            className="btn-tactile-dark group inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full text-white text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <span>All Projects</span>
            <span className="w-8 h-8 rounded-full bg-white text-[#141414] flex items-center justify-center">
              <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
