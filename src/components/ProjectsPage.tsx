import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ALL_PROJECTS,
  DisciplineCategory,
  ProjectShowcaseItem,
} from '../data/portfolioData';
import { ProjectMockupArtwork } from './ProjectMockupArtwork';

interface ProjectsPageProps {
  selectedCategory: DisciplineCategory;
  onSelectCategory: (category: DisciplineCategory) => void;
  onOpenProject: (project: ProjectShowcaseItem) => void;
  onStartProject: (category?: Exclude<DisciplineCategory, 'All'>) => void;
}

const CATEGORIES: DisciplineCategory[] = [
  'All',
  'Web & App Development',
  'Interactive Frontend',
  'APIs & Architecture',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenProject,
  onStartProject,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const filteredProjects =
    selectedCategory === 'All'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      aria-label="Projects Portfolio"
      className="relative bg-[#f5f5f5] pt-14 pb-24 md:pt-20 md:pb-28 px-4 sm:px-6 overflow-hidden"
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
        {/* Editorial Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6 mb-10">
          <motion.h1
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display-sans font-medium text-[44px] sm:text-[62px] leading-[1.02] tracking-[-0.04em] text-[#141414]"
          >
            <span className="block">Selected</span>
            <span className="block">Works</span>
          </motion.h1>
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-script italic text-[18px] sm:text-[21px] leading-[1.2] text-[#2E2E2E] sm:pb-1.5"
          >
            <span className="block">Products shipped</span>
            <span className="block">from idea to scale.</span>
          </motion.p>
        </div>

        {/* Discipline Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'btn-tactile-dark text-white'
                    : 'bg-white text-[#525252] border border-black/[0.06] hover:text-[#141414]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Filtered Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.75,
                delay: prefersReducedMotion ? 0 : index * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[26px] bg-white p-3.5 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.07)] border border-black/[0.03] flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                style={{
                  background: project.gradient,
                  boxShadow: project.shadowColor,
                }}
                className="group relative w-full rounded-[20px] p-3.5 pb-4 text-left cursor-pointer transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <div className="relative aspect-[16/10] w-full rounded-[14px] overflow-hidden bg-neutral-200 shadow-[0_14px_28px_-10px_rgba(0,0,0,0.35)]">
                  <ProjectMockupArtwork
                    variant={project.variant}
                    imageSrc={project.imageSrc}
                    title={project.title}
                  />
                </div>

                <div className="mt-3.5 px-1 flex items-center justify-between text-white">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[12px] font-normal text-white/85">{project.tag}</span>
                    <span className="font-display-sans font-semibold text-[19px] tracking-[-0.025em]">
                      {project.title}
                    </span>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </span>
                </div>
              </button>

              <div className="px-2.5 pt-4 pb-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[12px] text-[#7A7A7A]">
                    <span>{project.category}</span>
                    <span className="font-medium text-[#141414]">{project.outcome}</span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.58] text-[#525252]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-[#F4F4F5] text-[11.5px] font-medium text-[#404040]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="text-[12.5px] font-medium text-[#141414] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Read case study
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 text-center"
        >
          <p className="font-display-sans font-medium text-[22px] sm:text-[26px] tracking-[-0.025em] text-[#141414]">
            Want results like these for your product?
          </p>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() =>
                onStartProject(selectedCategory === 'All' ? undefined : selectedCategory)
              }
              className="btn-tactile-dark group inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full text-white text-[14px] font-medium whitespace-nowrap cursor-pointer transition-all duration-200 active:scale-[0.98]"
            >
              <span>Start a Project</span>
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
