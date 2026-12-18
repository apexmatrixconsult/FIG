import React, { useEffect, useState } from 'react';
import { Clock, Play, UserPlus } from 'lucide-react';
import { computeCountdown, CountdownSnapshot } from '../utils/sastTime';

interface HeroSectionProps {
  onWatchLive: () => void;
  onImNew: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onWatchLive, onImNew }) => {
  const [countdownMode, setCountdownMode] = useState<'sunday' | 'conference'>('sunday');
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    computeCountdown('sunday')
  );

  useEffect(() => {
    setSnapshot(computeCountdown(countdownMode));
    const timer = window.setInterval(() => {
      setSnapshot(computeCountdown(countdownMode));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdownMode]);

  const pad = (val: number) => String(val).padStart(2, '0');

  const renderCountdownCard = (wideCompact: boolean) => (
    <div
      className={`relative overflow-hidden bg-[#091830]/18 backdrop-blur-[3px] border border-white/15 rounded-xl text-white shadow-[0_8px_24px_rgba(4,12,28,0.22),inset_0_1px_0_rgba(255,255,255,0.16)] ${
        wideCompact
          ? 'w-full px-4 py-2.5 lg:px-5 lg:py-3'
          : 'w-full max-w-[300px] sm:max-w-[310px] p-3 sm:p-3.5'
      }`}
    >
      {/* 2x reduced glossy top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent"
      />

      <div className="relative z-10">
        {wideCompact ? (
          /* Desktop/Tablet: Single compact top row pairing date info + service toggle */
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 pb-2 border-b border-white/15">
            <div className="min-w-0">
              <p className="text-[10px] lg:text-[11px] font-medium text-white/95 flex items-center gap-1.5 leading-tight [text-shadow:0_1px_4px_rgba(0,0,0,0.45)]">
                <Clock className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#F87171] shrink-0" />
                <span className="truncate">{snapshot.targetLabel}</span>
              </p>
              <p className="text-xs lg:text-sm font-semibold text-white mt-0.5 truncate [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
                {snapshot.targetDateFormatted}
              </p>
            </div>

            <div
              role="group"
              aria-label="Countdown Target"
              className="grid grid-cols-2 gap-1 p-0.5 bg-white/6 border border-white/15 rounded-md shrink-0"
            >
              <button
                type="button"
                onClick={() => setCountdownMode('sunday')}
                className={`px-2.5 py-1 text-[10px] lg:text-[11px] font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                  countdownMode === 'sunday'
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                Sunday Service
              </button>
              <button
                type="button"
                onClick={() => setCountdownMode('conference')}
                className={`px-2.5 py-1 text-[10px] lg:text-[11px] font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                  countdownMode === 'conference'
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                Regional Conference
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-white/15">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-medium text-white/95 flex items-center gap-1.5 leading-tight [text-shadow:0_1px_4px_rgba(0,0,0,0.45)]">
                  <Clock className="w-3 h-3 text-[#F87171] shrink-0" />
                  <span className="truncate">{snapshot.targetLabel}</span>
                </p>
                <p className="text-[11px] sm:text-xs font-semibold text-white mt-0.5 truncate [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
                  {snapshot.targetDateFormatted}
                </p>
              </div>
            </div>

            <div
              role="group"
              aria-label="Countdown Target"
              className="grid grid-cols-2 gap-1 p-0.5 mt-2 bg-white/6 border border-white/15 rounded-md"
            >
              <button
                type="button"
                onClick={() => setCountdownMode('sunday')}
                className={`px-2 py-1 text-[10px] font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                  countdownMode === 'sunday'
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                Sunday Service
              </button>
              <button
                type="button"
                onClick={() => setCountdownMode('conference')}
                className={`px-2 py-1 text-[10px] font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                  countdownMode === 'conference'
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                Regional Conference
              </button>
            </div>
          </>
        )}

        {/* 4-Unit Countdown Grid */}
        <div className={`grid grid-cols-4 ${wideCompact ? 'gap-2 lg:gap-2.5 pt-2' : 'gap-1.5 pt-2.5'}`}>
          {[
            { label: 'Days', value: pad(snapshot.days) },
            { label: 'Hours', value: pad(snapshot.hours) },
            { label: 'Min', value: pad(snapshot.minutes) },
            { label: 'Sec', value: pad(snapshot.seconds) },
          ].map((unit) => (
            <div
              key={unit.label}
              className={`bg-white/6 border border-white/15 rounded-lg text-center flex flex-col justify-center ${
                wideCompact ? 'py-1.5 lg:py-2 px-2' : 'py-1.5 px-1'
              }`}
            >
              <div
                className={`font-mono-tabular font-bold text-white leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.65)] ${
                  wideCompact ? 'text-lg lg:text-xl xl:text-2xl' : 'text-base sm:text-lg'
                }`}
              >
                {unit.value}
              </div>
              <div
                className={`font-medium text-white/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.55)] ${
                  wideCompact ? 'text-[10px] lg:text-[11px] mt-0.5' : 'text-[10px] mt-0.5'
                }`}
              >
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        {snapshot.isServiceWindowNow && countdownMode === 'sunday' && (
          <div
            className={`border-t border-white/15 flex items-center justify-between gap-2 font-medium text-white/95 ${
              wideCompact ? 'mt-2 pt-1.5 text-[11px]' : 'mt-2 pt-2 text-[10px]'
            }`}
          >
            <span className="truncate">In session in Maitland</span>
            <button
              type="button"
              onClick={onWatchLive}
              className="font-semibold text-[#F87171] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Watch Now
            </button>
          </div>
        )}
      </div>
    </div>
  );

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
    <section id="home">
      {/* Mobile (<768px): Overlaid Hero Reverted with Left-Half Compact Copy Beside Couple */}
      <div className="md:hidden relative w-full overflow-hidden min-h-[460px] flex items-stretch">
        <img
          src="/assets/aistudio/hero_sec__Landscape__05187ee2.png"
          alt="Cape Town Table Mountain twilight skyline and leadership portrait"
          className="absolute inset-0 w-full h-full object-cover object-[72%_top]"
        />

        <div className="relative z-10 w-full px-4 sm:px-6 pt-7 pb-7 flex flex-col justify-between gap-6">
          {/* Left-half constrained text leaving couple on the right unobstructed */}
          <div className="w-[55%] min-[375px]:w-[56%] sm:w-[58%]">
            <h1 className="font-display text-[1.25rem] min-[375px]:text-[1.45rem] sm:text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-white [text-shadow:0_2px_12px_rgba(6,16,36,0.85)] text-balance mb-2">
              Welcome to Champions World Assembly
            </h1>
            <p className="text-[11px] min-[375px]:text-xs sm:text-sm text-white/95 [text-shadow:0_1px_8px_rgba(6,16,36,0.9)] leading-relaxed">
              Bring them in, train them, and release them. Join a vibrant family in Cape
              Town building people, homes, and communities grounded in Christian values.
            </p>
          </div>

          <div className="space-y-3.5">
            {actionButtons}
            {renderCountdownCard(false)}
          </div>
        </div>
      </div>

      {/* Tablet & Desktop (768px+): Full-Width Hero Banner with 2x Shorter Bottom-Right Countdown */}
      <div className="hidden md:flex relative w-full overflow-hidden min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] items-stretch">
        <img
          src="/assets/aistudio/hero_sec__Landscape__05187ee2.png"
          alt="Cape Town Table Mountain twilight skyline and leadership portrait"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-4 lg:pt-16 lg:pb-5 flex flex-col">
          <div className="grid grid-cols-12 gap-6 lg:gap-8 flex-1">
            {/* Left Column: White Typography & CTAs Centered */}
            <div className="col-span-6 flex flex-col justify-center pb-6">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-white/95 [text-shadow:0_1px_6px_rgba(6,16,36,0.75)] mb-3">
                Faith in God Ministries International · Cape Town Branch
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_14px_rgba(6,16,36,0.75)] text-balance mb-5">
                Welcome to Champions World Assembly
              </h1>
              <p className="text-base lg:text-lg text-white/95 [text-shadow:0_1px_8px_rgba(6,16,36,0.85)] leading-relaxed max-w-[50ch] mb-8">
                Bring them in, train them, and release them. Join a vibrant family in Cape
                Town building people, homes, and communities grounded in Christian values.
              </p>

              {actionButtons}
            </div>

            {/* Right Column: 2x Shorter Low-Gloss Countdown Anchored Flush Bottom-Right */}
            <div className="col-span-6 flex flex-col justify-end">
              {renderCountdownCard(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
