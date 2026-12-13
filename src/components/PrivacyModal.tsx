import React from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
    >
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto shadow-xl p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#1E3A8A]" />
            <h3 id="privacy-modal-title" className="font-display text-xl font-bold text-[#111827]">
              Privacy Policy & POPIA Notice
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-9 h-9 rounded-full border border-[#E5E7EB] text-[#4B5563] hover:text-[#111827] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-5 space-y-3 text-sm text-[#4B5563] leading-relaxed">
          <p>
            Faith in God Ministries International — Cape Town Branch respects your personal
            information in accordance with the Protection of Personal Information Act (POPIA)
            of South Africa.
          </p>
          <p>
            Information submitted via Event RSVPs, Plan Your Visit forms, or Partnership
            Giving references is used exclusively by our Cape Town pastoral and hospitality
            teams to coordinate gatherings, arrange campus transport, provide Arrow Kids
            safety check-in, and confirm stewardship receipts.
          </p>
          <p>
            We never sell or share congregation details with third-party marketers. To
            update or remove your contact details, email{' '}
            <a href="mailto:capetown@figmin.org" className="text-[#1E3A8A] underline">
              capetown@figmin.org
            </a>
            .
          </p>
        </div>

        <div className="pt-4 border-t border-[#E5E7EB] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
