import React, { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, X } from 'lucide-react';
import { VisitInquiry } from '../types/church';

interface PlanVisitModalProps {
  isOpen: boolean;
  preselectedMinistry?: string;
  onClose: () => void;
  onSubmitVisit: (inquiry: Omit<VisitInquiry, 'id' | 'createdAt'>) => void;
}

export const PlanVisitModal: React.FC<PlanVisitModalProps> = ({
  isOpen,
  preselectedMinistry,
  onClose,
  onSubmitVisit,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredSunday, setPreferredSunday] = useState('This Coming Sunday (09:30 SAST)');
  const [ministryInterest, setMinistryInterest] = useState(
    preselectedMinistry || 'Sunday Celebration Family Service'
  );
  const [householdSize, setHouseholdSize] = useState(1);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  useEffect(() => {
    if (preselectedMinistry) {
      setMinistryInterest(preselectedMinistry);
    }
  }, [preselectedMinistry]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    onSubmitVisit({
      fullName: cleanName,
      email: cleanEmail,
      phone: phone.trim(),
      preferredSunday,
      ministryInterest,
      householdSize: Math.max(1, Math.min(15, householdSize)),
      message: message.trim(),
    });

    setSubmittedName(cleanName);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrorMsg('');
  };

  const handleClose = () => {
    setSubmittedName('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-visit-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
    >
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto shadow-xl p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
          <div>
            <p className="text-xs font-semibold text-[#DC2626]">
              13 8th Avenue, Maitland · Cape Town
            </p>
            <h3
              id="plan-visit-title"
              className="font-display text-2xl font-bold text-[#111827] mt-0.5"
            >
              Plan Your Visit
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close plan a visit form"
            className="w-9 h-9 rounded-full border border-[#E5E7EB] text-[#4B5563] hover:text-[#111827] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedName ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#1E3A8A] mx-auto mb-3" />
            <h4 className="font-display text-xl font-bold text-[#111827]">
              We Can’t Wait to Meet You, {submittedName}
            </h4>
            <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
              Our Cape Town welcome host team has received your visit details for{' '}
              <strong className="text-[#111827]">{preferredSunday}</strong>. Look for the
              Welcome Desk at the main entrance at 13 8th Avenue, Maitland.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 space-y-4">
            <p className="text-xs sm:text-sm text-[#4B5563] flex items-start gap-2 bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-3.5">
              <MapPin className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
              <span>
                Let us know you’re coming so our Maitland hospitality team can reserve parking,
                assist with Arrow Kids check-in, or arrange a campus lift from UCT/CPUT/UWC.
              </span>
            </p>

            {errorMsg && (
              <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {errorMsg}
              </p>
            )}

            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Nomsa Khumalo"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#111827] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.co.za"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#111827] mb-1">
                  WhatsApp / Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+27 72 000 0000"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#111827] mb-1">
                  When Are You Visiting?
                </label>
                <select
                  value={preferredSunday}
                  onChange={(e) => setPreferredSunday(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] bg-white focus:outline-none focus:border-[#1E3A8A]"
                >
                  <option>This Coming Sunday (09:30 SAST)</option>
                  <option>Next Sunday (09:30 SAST)</option>
                  <option>Wednesday Midweek Word (18:30 SAST)</option>
                  <option>Youth Fire Friday / Rally</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#111827] mb-1">
                  Ministry Interest
                </label>
                <select
                  value={ministryInterest}
                  onChange={(e) => setMinistryInterest(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] bg-white focus:outline-none focus:border-[#1E3A8A]"
                >
                  <option>Sunday Celebration Family Service</option>
                  <option>Kingdom Woman</option>
                  <option>Real Man</option>
                  <option>Youth Fire</option>
                  <option value="Arrow Kids">Arrow Kids (Ages 3–12 & Families)</option>
                  <option>Worship Culture Cohort</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#111827] mb-1">
                  Guests / Family
                </label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={householdSize}
                  onChange={(e) => setHouseholdSize(Number(e.target.value) || 1)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm font-mono-tabular text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#111827] mb-1">
                  Questions or Campus Lift Details
                </label>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional prayer request or UCT/CPUT/UWC pickup note"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-3 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                Submit Visit Plan
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
