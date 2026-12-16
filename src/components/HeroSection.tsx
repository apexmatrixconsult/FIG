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

  const renderCountdownCard = (stretched: boolean) => (
    <div
      className={`relative overflow-hidden bg-[#091830]/18 backdrop-blur-[3px] border border-white/15 rounded-xl text-white shadow-[0_8px_24px_rgba(4,12,28,0.22),inset_0_1px_0_rgba(255,255,255,0.16)] ${
        stretched
          ? 'w-full min-h-[240px] lg:min-h-[295px] xl:min-h-[325px] p-5 lg:p-6 flex flex-col justify-between'
          : 'w-full max-w-[300px] sm:max-w-[310px] p-3 sm:p-3.5'
      }`}
    >
      {/* 2x reduced glossy top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent"
      />

      <div className={`relative z-10 ${stretched ? 'flex-1 flex flex-col justify-between gap-4' : ''}`}>
        <div
          className={`flex items-start justify-between gap-2 border-b border-white/15 ${
            stretched ? 'pb-3 lg:pb-4' : 'pb-2'
          }`}
        >
          <div className="min-w-0">
            <p
              className={`font-medium text-white/95 flex items-center gap-1.5 leading-tight [text-shadow:0_1px_4px_rgba(0,0,0,0.45)] ${
                stretched ? 'text-xs lg:text-sm' : 'text-[10px] sm:text-[11px]'
              }`}
            >
              <Clock className={`${stretched ? 'w-3.5 h-3.5 lg:w-4 lg:h-4' : 'w-3 h-3'} text-[#F87171] shrink-0`} />
              <span className="truncate">{snapshot.targetLabel}</span>
            </p>
            <p
              className={`font-semibold text-white mt-0.5 truncate [text-shadow:0_1px_4px_rgba(0,0,0,0.5)] ${
                stretched ? 'text-sm lg:text-lg' : 'text-[11px] sm:text-xs'
              }`}
            >
              {snapshot.targetDateFormatted}
            </p>
          </div>
        </div>

        {/* Segmented Toggle */}
        <div
          role="group"
          aria-label="Countdown Target"
          className={`grid grid-cols-2 gap-1 p-0.5 bg-white/6 border border-white/15 rounded-md ${
            stretched ? 'lg:p-1 lg:rounded-lg' : 'mt-2'
          }`}
        >
          <button
            type="button"
            onClick={() => setCountdownMode('sunday')}
            className={`font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
              stretched ? 'px-3 py-1.5 lg:py-2 text-[11px] lg:text-xs' : 'px-2 py-1 text-[10px]'
            } ${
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
            className={`font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
              stretched ? 'px-3 py-1.5 lg:py-2 text-[11px] lg:text-xs' : 'px-2 py-1 text-[10px]'
            } ${
              countdownMode === 'conference'
                ? 'bg-[#DC2626] text-white shadow-xs'
                : 'text-white/90 hover:text-white'
            }`}
          >
            Regional Conference
          </button>
        </div>

        {/* 4-Unit Countdown Grid */}
        <div className={`grid grid-cols-4 ${stretched ? 'gap-2.5 lg:gap-3 pt-1' : 'gap-1.5 pt-2.5'}`}>
          {[
            { label: 'Days', value: pad(snapshot.days) },
            { label: 'Hours', value: pad(snapshot.hours) },
            { label: 'Min', value: pad(snapshot.minutes) },
            { label: 'Sec', value: pad(snapshot.seconds) },
          ].map((unit) => (
            <div
              key={unit.label}
              className={`bg-white/6 border border-white/15 rounded-lg text-center flex flex-col justify-center ${
                stretched ? 'py-3.5 lg:py-5 px-2 lg:rounded-xl' : 'py-1.5 px-1'
              }`}
            >
              <div
                className={`font-mono-tabular font-bold text-white leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.65)] ${
                  stretched ? 'text-2xl lg:text-3xl xl:text-4xl' : 'text-base sm:text-lg'
                }`}
              >
                {unit.value}
              </div>
              <div
                className={`font-medium text-white/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.55)] ${
                  stretched ? 'text-[11px] lg:text-xs mt-1' : 'text-[10px] mt-0.5'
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
              stretched ? 'pt-3 text-xs' : 'mt-2 pt-2 text-[10px]'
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
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={onWatchLive}
        className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Play className="w-4 h-4 fill-current" />
        Watch Live
      </button>
      <button
        type="button"
        onClick={onImNew}
        className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-semibold text-white bg-white/15 backdrop-blur-sm border border-white/50 hover:bg-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <UserPlus className="w-4 h-4" />
        I&apos;m New
      </button>
    </div>
  );

  return (
    <section id="home">
      {/* Mobile (<768px): Overlaid Hero Reverted with Left-Half Compact Copy Beside Couple */}
      <div className="md:hidden relative w-full overflow-hidden min-h-[480px] flex items-stretch">
        <img
          src="/assets/aistudio/hero_sec__Landscape__05187ee2.png"
          alt="Cape Town Table Mountain twilight skyline and leadership portrait"
          className="absolute inset-0 w-full h-full object-cover object-[72%_top]"
        />

        <div className="relative z-10 w-full px-4 sm:px-6 pt-8 pb-8 flex flex-col justify-between gap-6">
          {/* Left-half constrained text leaving couple on the right unobstructed */}
          <div className="w-[56%] sm:w-[58%]">
            <h1 className="font-display text-[1.4rem] sm:text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-white [text-shadow:0_2px_12px_rgba(6,16,36,0.85)] text-balance mb-2.5">
              Welcome to Champions World Assembly
            </h1>
            <p className="text-xs sm:text-sm text-white/95 [text-shadow:0_1px_8px_rgba(6,16,36,0.9)] leading-relaxed">
              Bring them in, train them, and release them. Join a vibrant family in Cape
              Town building people, homes, and communities grounded in Christian values.
            </p>
          </div>

          <div className="space-y-4">
            {actionButtons}
            {renderCountdownCard(false)}
          </div>
        </div>
      </div>

      {/* Tablet & Desktop (768px+): Full-Width Hero Banner with Stretched Countdown Below Elbows */}
      <div className="hidden md:flex relative w-full overflow-hidden min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] items-stretch">
        <img
          src="/assets/aistudio/hero_sec__Landscape__05187ee2.png"
          alt="Cape Town Table Mountain twilight skyline and leadership portrait"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-6 lg:pt-20 lg:pb-8 flex flex-col justify-end">
          <div className="grid grid-cols-12 gap-6 lg:gap-8 items-end">
            {/* Left Column: White Typography & CTAs */}
            <div className="col-span-6 self-center pb-4 lg:pb-8">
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

            {/* Right Column: Stretched Low-Gloss Countdown Covering Couple Below Elbows to Bottom */}
            <div className="col-span-6 flex items-end pt-36 lg:pt-48 xl:pt-52">
              {renderCountdownCard(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
