import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onPlanVisit: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Ministries', href: '#ministries' },
  { label: 'Watch Live', href: '#watch-live' },
  { label: 'Events', href: '#events' },
  { label: 'News', href: '#news' },
  { label: 'Give', href: '#give' },
];

export const Navbar: React.FC<NavbarProps> = ({ onPlanVisit }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Single-line Brand Lockup */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded-md"
        >
          <img
            src="/assets/aistudio/Champions_Logo_a07661ef.PNG"
            alt="Champions World Assembly logo"
            className="h-11 w-11 object-contain shrink-0"
          />
          <span className="font-display font-bold tracking-tight flex flex-col sm:flex-row sm:items-center sm:gap-1.5 leading-tight shrink-0">
            <span className="text-[13px] sm:text-sm xl:text-base text-[#111827] whitespace-nowrap">
              Champions World Assembly
            </span>
            <span className="hidden sm:inline text-[#9CA3AF] font-normal">|</span>
            <span className="text-[11px] sm:text-sm xl:text-base font-semibold sm:font-bold text-[#1E3A8A] whitespace-nowrap">
              Cape Town
            </span>
          </span>
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#4B5563]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#111827] hover:underline underline-offset-4 decoration-[#DC2626] decoration-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPlanVisit}
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Plan Your Visit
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
        <div className="lg:hidden bg-white border-b border-[#E5E7EB] shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-[#111827] hover:bg-[#FAF9F6] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onPlanVisit();
                }}
                className="w-full py-3 px-5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                Plan Your Visit
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
