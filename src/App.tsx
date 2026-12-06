/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { AboutSection } from './components/AboutSection';
import { BringToTableSection } from './components/BringToTableSection';
import { CareerPathSection } from './components/CareerPathSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactPage } from './components/ContactPage';
import { FooterSection } from './components/FooterSection';
import { HelpSection } from './components/HelpSection';
import { HeroSection } from './components/HeroSection';
import { ProjectDetailModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsPage } from './components/ProjectsPage';
import { ScrollCursor } from './components/ScrollCursor';
import { ServiceCardsShowcase } from './components/ServiceCardsShowcase';
import { ServicesPage } from './components/ServicesPage';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WorksSection } from './components/WorksSection';
import { DisciplineCategory, ProjectShowcaseItem } from './data/portfolioData';

export type AppPage = 'home' | 'about' | 'projects' | 'services' | 'contact';

const PAGE_PATHS: Record<AppPage, string> = {
  home: '/',
  about: '/about',
  projects: '/projects',
  services: '/services',
  contact: '/contact',
};

const resolvePageFromPath = (pathname: string): AppPage => {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/projects') return 'projects';
  if (clean === '/services') return 'services';
  if (clean === '/contact') return 'contact';
  return 'home';
};

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [currentPage, setCurrentPage] = useState<AppPage>(() =>
    typeof window !== 'undefined' ? resolvePageFromPath(window.location.pathname) : 'home'
  );
  const [projectCategory, setProjectCategory] = useState<DisciplineCategory>('All');
  const [highlightedService, setHighlightedService] = useState<
    Exclude<DisciplineCategory, 'All'> | undefined
  >(undefined);
  const [preselectedService, setPreselectedService] = useState<
    Exclude<DisciplineCategory, 'All'> | undefined
  >(undefined);
  const [selectedProject, setSelectedProject] = useState<ProjectShowcaseItem | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (
    page: AppPage,
    options?: {
      category?: DisciplineCategory;
      service?: Exclude<DisciplineCategory, 'All'>;
    }
  ) => {
    if (options?.category) {
      setProjectCategory(options.category);
    }
    if (options?.service) {
      if (page === 'services') {
        setHighlightedService(options.service);
      }
      if (page === 'contact') {
        setPreselectedService(options.service);
      }
    } else if (page === 'services') {
      setHighlightedService(undefined);
    }

    setCurrentPage(page);

    const targetPath = PAGE_PATHS[page];
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#141414]">
      <ScrollCursor />

      <Navbar currentPage={currentPage} onNavigatePage={navigateTo} />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {currentPage === 'home' && (
              <>
                <HeroSection onStartProject={() => navigateTo('contact')} />

                <ServiceCardsShowcase
                  onSelectService={(service) => navigateTo('services', { service })}
                />

                <AboutSection onOpenAboutModal={() => navigateTo('about')} />

                <BringToTableSection
                  onSelectService={(service) => navigateTo('services', { service })}
                  onOpenAllServices={() => navigateTo('services')}
                />

                <WorksSection
                  onOpenProject={(project) => setSelectedProject(project)}
                  onOpenAllProjects={() => navigateTo('projects', { category: 'All' })}
                />

                <HelpSection
                  onSelectCapability={(service) => navigateTo('contact', { service })}
                />

                <CareerPathSection onOpenAboutModal={() => navigateTo('about')} />

                <TestimonialsSection />

                <CertificationsSection onOpenAboutModal={() => navigateTo('about')} />
              </>
            )}

            {currentPage === 'about' && (
              <AboutPage
                onStartProject={() => navigateTo('contact')}
                onNavigateServices={() => navigateTo('services')}
              />
            )}

            {currentPage === 'projects' && (
              <ProjectsPage
                selectedCategory={projectCategory}
                onSelectCategory={setProjectCategory}
                onOpenProject={(project) => setSelectedProject(project)}
                onStartProject={(service) => navigateTo('contact', { service })}
              />
            )}

            {currentPage === 'services' && (
              <ServicesPage
                highlightedService={highlightedService}
                onSelectService={(service) => navigateTo('contact', { service })}
              />
            )}

            {currentPage === 'contact' && (
              <ContactPage initialService={preselectedService} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <FooterSection
        compact={currentPage === 'contact'}
        onNavigatePage={(page) => navigateTo(page)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilarProject={(category) => navigateTo('contact', { service: category })}
      />
    </div>
  );
}
