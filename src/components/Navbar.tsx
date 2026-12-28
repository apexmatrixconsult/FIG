import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppPage = 'home' | 'about' | 'ministries';

interface NavbarProps {
  currentPage: AppPage;
  onNavigatePage: (page: AppPage) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenGiving: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigatePage,
  onNavigateSection,
  onOpenGiving,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setDrawerOpen(false);
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [drawerOpen]);

  const handlePageClick = (page: AppPage) => {
    setDrawerOpen(false);
    onNavigatePage(page);
  };

  const handleSectionClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigateSection(sectionId);
  };

  const handleGiveClick = () => {
    setDrawerOpen(false);
    if (typeof onOpenGiving === 'function') {
      onOpenGiving();
    } else {
      onNavigateSection('give');
    }
  };

  const navLinkClass = (isActive = false) =>
    `py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded ${
      isActive
        ? 'text-[#111827] font-semibold underline underline-offset-4 decoration-[#DC2626] decoration-2'
        : 'hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2'
    }`;

  return (
    <header
      ref={headerRef}
      className="fixed top-0 inset-x-0 z-40 h-16 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 xl:gap-8">
        {/* Zone 1: Refined Champions Logo | FIG Logo (Clicks Home) */}
        <button
          type="button"
          onClick={() => handlePageClick('home')}
          aria-label="Go to Champions World Assembly & Faith in God Ministries International home page"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded-lg"
        >
          <span className="inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 overflow-hidden rounded-full shrink-0">
            <img
              src="/assets/aistudio/Champions_Logo_a07661ef.PNG"
              alt="Champions World Assembly logo"
              decoding="async"
              className="w-[122%] h-[122%] max-w-none object-contain shrink-0"
            />
          </span>
          <span aria-hidden="true" className="h-6 sm:h-7 w-px bg-[#D1D5DB] shrink-0" />
          <span className="inline-flex items-center justify-center h-8 w-[90px] sm:h-9 sm:w-[104px] overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/Fig_Logo_f11e4faa.png"
              alt="Faith in God Ministries International logo"
              decoding="async"
              className="w-[129%] max-w-none h-auto shrink-0"
            />
          </span>
        </button>

        {/* Zone 2: Single-line Navigation Links (Home, About Us, Ministries, Watch Live, Events, News) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#4B5563]"
        >
          <button
            type="button"
            onClick={() => handlePageClick('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handlePageClick('about')}
            className={navLinkClass(currentPage === 'about')}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handlePageClick('ministries')}
            className={navLinkClass(currentPage === 'ministries')}
          >
            Ministries
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('watch-live')}
            className={navLinkClass(false)}
          >
            Watch Live
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('events')}
            className={navLinkClass(false)}
          >
            Events
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('news')}
            className={navLinkClass(false)}
          >
            News
          </button>
        </nav>

        {/* Zone 3: Single Primary Action (Give -> opens payment gateway pop-up) + Mobile Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleGiveClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Give
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#FAF9F6] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer (<1024px) */}
      {drawerOpen && (
        <div className="animate-drawer-enter lg:hidden bg-white border-b border-[#E5E7EB] shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            <button
              type="button"
              onClick={() => handlePageClick('home')}
              className={`text-left px-3 py-3 rounded-lg text-base font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                currentPage === 'home'
                  ? 'bg-[#FAF9F6] text-[#DC2626] font-semibold'
                  : 'text-[#111827] hover:bg-[#FAF9F6]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handlePageClick('about')}
              className={`text-left px-3 py-3 rounded-lg text-base font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                currentPage === 'about'
                  ? 'bg-[#FAF9F6] text-[#DC2626] font-semibold'
                  : 'text-[#111827] hover:bg-[#FAF9F6]'
              }`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handlePageClick('ministries')}
              className={`text-left px-3 py-3 rounded-lg text-base font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                currentPage === 'ministries'
                  ? 'bg-[#FAF9F6] text-[#DC2626] font-semibold'
                  : 'text-[#111827] hover:bg-[#FAF9F6]'
              }`}
            >
              Ministries
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('watch-live')}
              className="text-left px-3 py-3 rounded-lg text-base font-medium text-[#111827] hover:bg-[#FAF9F6] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              Watch Live
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('events')}
              className="text-left px-3 py-3 rounded-lg text-base font-medium text-[#111827] hover:bg-[#FAF9F6] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              Events
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('news')}
              className="text-left px-3 py-3 rounded-lg text-base font-medium text-[#111827] hover:bg-[#FAF9F6] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              News
            </button>

            <div className="pt-3 mt-2 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={handleGiveClick}
                className="w-full py-3 px-5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                Give
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
