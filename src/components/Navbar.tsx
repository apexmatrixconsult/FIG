import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppPage = 'home' | 'about' | 'ministries';

interface NavbarProps {
  currentPage: AppPage;
  onNavigatePage: (page: AppPage) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigatePage,
  onNavigateSection,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handlePageClick = (page: AppPage) => {
    setDrawerOpen(false);
    onNavigatePage(page);
  };

  const handleSectionClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigateSection(sectionId);
  };

  const navLinkClass = (isActive = false) =>
    `py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded ${
      isActive
        ? 'text-[#111827] font-semibold underline underline-offset-4 decoration-[#DC2626] decoration-2'
        : 'hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2'
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-[72px] bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Enlarged Champions Logo | FIG Logo (Clicks Home) */}
        <button
          type="button"
          onClick={() => handlePageClick('home')}
          aria-label="Go to Champions World Assembly & Faith in God Ministries International home page"
          className="flex items-center gap-3 sm:gap-4 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded-lg"
        >
          <span className="inline-flex items-center justify-center h-12 w-12 sm:h-[54px] sm:w-[54px] overflow-hidden rounded-full shrink-0">
            <img
              src="/assets/aistudio/Champions_Logo_a07661ef.PNG"
              alt="Champions World Assembly logo"
              className="w-[122%] h-[122%] max-w-none object-contain shrink-0"
            />
          </span>
          <span aria-hidden="true" className="h-9 sm:h-10 w-px bg-[#D1D5DB] shrink-0" />
          <span className="inline-flex items-center justify-center h-12 w-[138px] sm:h-[54px] sm:w-[155px] overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/Fig_Logo_f11e4faa.png"
              alt="Faith in God Ministries International logo"
              className="w-[129%] max-w-none h-auto shrink-0"
            />
          </span>
        </button>

        {/* Zone 2: Single-line Navigation Links (About Us, Ministries, Watch Live, Events, News) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#4B5563]"
        >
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

        {/* Zone 3: Single Primary Action (Give -> scrolls to Give section) + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSectionClick('give')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Give
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer (<1024px) */}
      {drawerOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E7EB] shadow-lg max-h-[calc(100dvh-72px)] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            <button
              type="button"
              onClick={() => handlePageClick('about')}
              className={`text-left px-3 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer ${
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
              className={`text-left px-3 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer ${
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
              className="text-left px-3 py-3 rounded-lg text-base font-medium text-[#111827] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              Watch Live
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('events')}
              className="text-left px-3 py-3 rounded-lg text-base font-medium text-[#111827] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              Events
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('news')}
              className="text-left px-3 py-3 rounded-lg text-base font-medium text-[#111827] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              News
            </button>

            <div className="pt-3 mt-2 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => handleSectionClick('give')}
                className="w-full py-3 px-5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer"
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
