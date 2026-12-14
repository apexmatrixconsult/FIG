import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';

interface FooterSectionProps {
  onNavigatePage: (page: 'home' | 'about' | 'ministries') => void;
  onOpenPlanVisit: () => void;
  onOpenAdmin: () => void;
  onOpenPrivacy: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onNavigatePage,
  onOpenPlanVisit,
  onOpenAdmin,
  onOpenPrivacy,
}) => {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#FAF9F6] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-[#E5E7EB]">
          {/* Column 1: Cape Town Assembly Identity */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center h-14 w-[168px] overflow-hidden shrink-0">
                <img
                  src="/assets/aistudio/Fig_Logo_f11e4faa.png"
                  alt="Faith in God Ministries International logo"
                  className="w-full h-full object-cover object-center scale-[1.2]"
                />
              </span>
              <span className="font-display font-bold text-sm text-[#1E3A8A]">
                Cape Town
              </span>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Faith in God Ministries International — Cape Town Branch. Bring them in, train
              them, and release them.
            </p>
            <p className="text-xs font-medium text-[#1E3A8A]">
              Building faith, family, and posterity in the Mother City.
            </p>
          </div>

          {/* Column 2: Address & Service Times */}
          <div className="lg:col-span-4 space-y-3 text-sm text-[#4B5563]">
            <h3 className="font-display text-sm font-bold text-[#111827]">
              Cape Town Sanctuary & Times
            </h3>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#DC2626] mt-0.5 shrink-0" />
              <span>13 8th Avenue, Maitland, Cape Town, 7405, South Africa</span>
            </p>
            <div className="space-y-1 pl-6 text-xs sm:text-sm">
              <p>
                <strong className="text-[#111827]">Sundays:</strong> 09:30 AM SAST
              </p>
              <p>
                <strong className="text-[#111827]">Midweek Prayer & Word:</strong> Wednesdays
                06:30 PM SAST
              </p>
            </div>
            <div className="pt-1 space-y-1.5">
              <a
                href="mailto:capetown@figmin.org"
                className="flex items-center gap-2 text-[#111827] hover:text-[#DC2626] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1E3A8A]" />
                <span>capetown@figmin.org</span>
              </a>
              <a
                href="tel:+27210000000"
                className="flex items-center gap-2 text-[#111827] hover:text-[#DC2626] transition-colors font-mono-tabular"
              >
                <Phone className="w-4 h-4 text-[#1E3A8A]" />
                <span>+27 (0)21 000 0000</span>
              </a>
            </div>
          </div>

          {/* Column 3: Quick Links & Social */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold text-[#111827]">
                Connect & Quick Links
              </h3>
              <ul className="space-y-2 text-[#4B5563]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('about')}
                    className="text-left hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('ministries')}
                    className="text-left hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    Core Ministries
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPlanVisit}
                    className="text-left font-medium text-[#DC2626] hover:underline cursor-pointer"
                  >
                    Plan a Visit
                  </button>
                </li>
                <li>
                  <a
                    href="https://figmin.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#111827] transition-colors"
                  >
                    <span>Global HQ (Harare)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="text-left hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    Admin Portal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-left hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold text-[#111827]">
                Follow Cape Town
              </h3>
              <ul className="space-y-2 text-[#4B5563]">
                <li>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#111827] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#111827] transition-colors"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#111827] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4B5563]">
          <p>
            © {new Date().getFullYear()} Faith in God Ministries International — Cape Town
            Branch. All rights reserved.
          </p>
          <p>13 8th Avenue, Maitland, Cape Town · Global HQ: Harare, Zimbabwe</p>
        </div>
      </div>
    </footer>
  );
};
