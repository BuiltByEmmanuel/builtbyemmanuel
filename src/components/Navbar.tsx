import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { AppPage } from '../App';
import { DisciplineCategory } from '../data/portfolioData';

interface NavbarProps {
  currentPage: AppPage;
  onNavigatePage: (
    page: AppPage,
    options?: {
      category?: DisciplineCategory;
      service?: Exclude<DisciplineCategory, 'All'>;
    }
  ) => void;
}

type DropdownKey = 'projects' | 'services' | null;

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigatePage }) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const navigate = (
    page: AppPage,
    options?: {
      category?: DisciplineCategory;
      service?: Exclude<DisciplineCategory, 'All'>;
    }
  ) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    onNavigatePage(page, options);
  };

  return (
    <header className="sticky top-6 z-40 px-4 sm:px-6 pointer-events-none">
      <div
        ref={navRef}
        className="pointer-events-auto relative mx-auto max-w-[920px] rounded-full bg-white/95 backdrop-blur-md border border-black/[0.04] navbar-pill px-3 py-2.5 flex items-center justify-between gap-4"
      >
        {/* Left Zone: Custom BuiltByEmmanuel Logo Mark & Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="BuiltByEmmanuel Home"
          className="group flex items-center gap-2.5 shrink-0 pl-0.5 pr-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 cursor-pointer"
        >
          <span
            style={{
              background: 'linear-gradient(160deg, #2d2d32 0%, #161619 52%, #0a0a0c 100%)',
              boxShadow:
                '0 8px 18px -6px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.24)',
            }}
            className="w-10 h-10 rounded-[13px] flex items-center justify-center shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          >
            <svg
              viewBox="0 0 40 40"
              className="w-6 h-6"
              fill="none"
              role="img"
              aria-label="BuiltByEmmanuel monogram"
            >
              {/* Geometric Architectural B + E Monogram */}
              <path
                d="M9 10.5H16.2C18.8 10.5 20.5 12 20.5 14.3C20.5 16 19.4 17.3 17.8 17.8C19.8 18.3 21.1 19.8 21.1 22C21.1 24.6 19.1 26.5 16.3 26.5H9V10.5Z"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M9.5 18.1H16.8"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M25 10.5H31.5M25 18.5H30.2M25 26.5H31.5M25 10.5V26.5"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="31.5" cy="18.5" r="1.6" fill="#00C83C" />
            </svg>
          </span>

          <span className="hidden sm:flex items-baseline whitespace-nowrap leading-none">
            <span className="font-display-sans font-extrabold text-[15px] tracking-[-0.04em] text-[#141414]">
              BuiltBy
            </span>
            <span className="font-script italic font-bold text-[17px] tracking-[-0.01em] text-[#141414] ml-[1px]">
              Emmanuel
            </span>
          </span>
        </button>

        {/* Center Zone: Clean Single-Line Multi-Page Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center md:gap-3.5 lg:gap-6 text-[13.5px] lg:text-[14px] font-medium text-[#555555]"
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded px-1 py-1 ${
              currentPage === 'home' ? 'text-[#141414] font-semibold' : 'hover:text-[#141414]'
            }`}
          >
            Home
          </button>

          {/* Projects Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('projects')}
              aria-expanded={openDropdown === 'projects'}
              className={`flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded px-1 py-1 ${
                currentPage === 'projects'
                  ? 'text-[#141414] font-semibold'
                  : 'hover:text-[#141414]'
              }`}
            >
              <span>Projects</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#777777] transition-transform duration-150 ${
                  openDropdown === 'projects' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'projects' && (
              <div className="absolute left-0 top-full mt-3 w-56 rounded-2xl bg-white border border-black/[0.06] shadow-xl p-2 z-50">
                <button
                  type="button"
                  onClick={() => navigate('projects', { category: 'All' })}
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] font-medium text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  All Projects
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate('projects', { category: 'Web & App Development' })
                  }
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] text-[#525252] hover:text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Web &amp; App Development
                </button>
                <button
                  type="button"
                  onClick={() => navigate('projects', { category: 'Interactive Frontend' })}
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] text-[#525252] hover:text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Interactive Frontend
                </button>
                <button
                  type="button"
                  onClick={() => navigate('projects', { category: 'APIs & Architecture' })}
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] text-[#525252] hover:text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  APIs &amp; Architecture
                </button>
              </div>
            )}
          </div>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('services')}
              aria-expanded={openDropdown === 'services'}
              className={`flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded px-1 py-1 ${
                currentPage === 'services'
                  ? 'text-[#141414] font-semibold'
                  : 'hover:text-[#141414]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#777777] transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full mt-3 w-56 rounded-2xl bg-white border border-black/[0.06] shadow-xl p-2 z-50">
                <button
                  type="button"
                  onClick={() => navigate('services')}
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] font-medium text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  All Services
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate('services', { service: 'Web & App Development' })
                  }
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] text-[#525252] hover:text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Web &amp; App Development
                </button>
                <button
                  type="button"
                  onClick={() => navigate('services', { service: 'Interactive Frontend' })}
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] text-[#525252] hover:text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Interactive Frontend
                </button>
                <button
                  type="button"
                  onClick={() => navigate('services', { service: 'APIs & Architecture' })}
                  className="w-full text-left px-3 py-2 rounded-xl text-[13px] text-[#525252] hover:text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  APIs &amp; Architecture
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('about')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded px-1 py-1 ${
              currentPage === 'about'
                ? 'text-[#141414] font-semibold'
                : 'hover:text-[#141414]'
            }`}
          >
            About Me
          </button>

          <button
            type="button"
            onClick={() => navigate('contact')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded px-1 py-1 ${
              currentPage === 'contact'
                ? 'text-[#141414] font-semibold'
                : 'hover:text-[#141414]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Zone: Primary Contact Action & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="btn-tactile-dark text-white rounded-full px-5 lg:px-6 py-2.5 text-[13.5px] lg:text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            Contact me
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-full mt-3 rounded-3xl bg-white border border-black/[0.06] shadow-xl p-4 flex flex-col gap-1 z-50">
            <button
              type="button"
              onClick={() => navigate('home')}
              className={`text-left px-4 py-2.5 rounded-xl text-sm hover:bg-neutral-100 ${
                currentPage === 'home' ? 'font-semibold text-[#141414]' : 'text-[#525252]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('projects', { category: 'All' })}
              className={`text-left px-4 py-2.5 rounded-xl text-sm hover:bg-neutral-100 ${
                currentPage === 'projects'
                  ? 'font-semibold text-[#141414]'
                  : 'text-[#525252]'
              }`}
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => navigate('services')}
              className={`text-left px-4 py-2.5 rounded-xl text-sm hover:bg-neutral-100 ${
                currentPage === 'services'
                  ? 'font-semibold text-[#141414]'
                  : 'text-[#525252]'
              }`}
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => navigate('about')}
              className={`text-left px-4 py-2.5 rounded-xl text-sm hover:bg-neutral-100 ${
                currentPage === 'about'
                  ? 'font-semibold text-[#141414]'
                  : 'text-[#525252]'
              }`}
            >
              About Me
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className={`text-left px-4 py-2.5 rounded-xl text-sm hover:bg-neutral-100 ${
                currentPage === 'contact'
                  ? 'font-semibold text-[#141414]'
                  : 'text-[#525252]'
              }`}
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
