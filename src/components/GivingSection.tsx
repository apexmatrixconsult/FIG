import React from 'react';
import { HeartHandshake } from 'lucide-react';
import { GIVING_PILLARS } from '../data/initialData';
import { GivingPledge } from '../types/church';

interface GivingSectionProps {
  onOpenGiving: (pillar?: GivingPledge['pillar']) => void;
}

export const GivingSection: React.FC<GivingSectionProps> = ({ onOpenGiving }) => {
  return (
    <section id="give" className="below-fold-section py-16 sm:py-20 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111827] text-white rounded-3xl p-5 sm:p-10 lg:p-14 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F87171] mb-2">
                Partnership &amp; Generosity
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                Your partnership helps us reach people, raise families, and serve Cape Town.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenGiving()}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              <HeartHandshake className="w-4 h-4" />
              Partner With Us / Give
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-8 sm:pt-10">
            {GIVING_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/25"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#F87171]">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-2 mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">{pillar.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenGiving(pillar.title)}
                  className="mt-5 text-left text-xs font-semibold text-[#F87171] hover:underline cursor-pointer"
                >
                  Give to {pillar.title}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
