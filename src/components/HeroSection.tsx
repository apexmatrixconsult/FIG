import React from 'react';
import { Play, UserPlus } from 'lucide-react';
import { CHAMPIONS_BANNER_MANDATE } from '../data/initialData';
import { ServiceCountdown } from './ServiceCountdown';

interface HeroSectionProps {
  onWatchLive: () => void;
  onImNew: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onWatchLive, onImNew }) => {
  const actionButtons = (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
      <button
        type="button"
        onClick={onWatchLive}
        className="inline-flex items-center justify-center gap-2 px-4 min-[375px]:px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs min-[375px]:text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
        Watch Live
      </button>
      <button
        type="button"
        onClick={onImNew}
        className="inline-flex items-center justify-center gap-2 px-4 min-[375px]:px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs min-[375px]:text-sm font-semibold text-white bg-white/15 backdrop-blur-sm border border-white/50 hover:bg-white/25 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        I&apos;m New
      </button>
    </div>
  );

  return (
    <section id="home" className="relative w-full overflow-hidden">
      {/* Single responsive high-priority hero image (avoids duplicate 3.4MB decoding on mobile & desktop) */}
      <img
        src="/assets/aistudio/hero_sec__Landscape__05187ee2.png"
        alt="Cape Town Table Mountain twilight skyline and leadership portrait"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-[72%_top] md:object-top"
      />

      {/* Mobile (<768px): Overlaid Hero with Left-Half Compact Copy Beside Couple */}
      <div className="md:hidden relative z-10 w-full min-h-[460px] px-4 sm:px-6 pt-7 pb-7 flex flex-col justify-between gap-6">
        <div className="w-[55%] min-[375px]:w-[56%] sm:w-[58%]">
          <h1 className="font-display text-[1.25rem] min-[375px]:text-[1.45rem] sm:text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-white [text-shadow:0_2px_12px_rgba(6,16,36,0.85)] text-balance mb-2">
            Welcome to Champions World Assembly
          </h1>
          <p className="text-[11px] min-[375px]:text-xs sm:text-sm text-white/95 [text-shadow:0_1px_8px_rgba(6,16,36,0.9)] leading-relaxed">
            {CHAMPIONS_BANNER_MANDATE.heroSummary}
          </p>
          <p className="text-[10px] min-[375px]:text-[11px] font-semibold text-[#F87171] mt-1.5 [text-shadow:0_1px_6px_rgba(6,16,36,0.9)]">
            {CHAMPIONS_BANNER_MANDATE.scripture}
          </p>
        </div>

        <div className="space-y-3.5">
          {actionButtons}
          <ServiceCountdown wideCompact={false} onWatchLive={onWatchLive} />
        </div>
      </div>

      {/* Tablet & Desktop (768px+): Full-Width Hero Banner with Bottom-Right Countdown */}
      <div className="hidden md:flex relative z-10 w-full max-w-7xl mx-auto min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] px-6 lg:px-8 pt-12 pb-4 lg:pt-16 lg:pb-5 flex-col">
        <div className="grid grid-cols-12 gap-6 lg:gap-8 flex-1">
          {/* Left Column: White Typography & CTAs Centered */}
          <div className="col-span-6 flex flex-col justify-center pb-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-white/95 [text-shadow:0_1px_6px_rgba(6,16,36,0.75)] mb-3">
              Faith in God Ministries International · Cape Town · {CHAMPIONS_BANNER_MANDATE.scripture}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_14px_rgba(6,16,36,0.75)] text-balance mb-5">
              Welcome to Champions World Assembly
            </h1>
            <p className="text-base lg:text-lg text-white/95 [text-shadow:0_1px_8px_rgba(6,16,36,0.85)] leading-relaxed max-w-[50ch] mb-8">
              {CHAMPIONS_BANNER_MANDATE.heroSummary}
            </p>

            {actionButtons}
          </div>

          {/* Right Column: Low-Gloss Countdown Anchored Flush Bottom-Right */}
          <div className="col-span-6 flex flex-col justify-end">
            <ServiceCountdown wideCompact={true} onWatchLive={onWatchLive} />
          </div>
        </div>
      </div>
    </section>
  );
};
