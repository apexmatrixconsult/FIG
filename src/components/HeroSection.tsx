import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Play } from 'lucide-react';
import { IMPACT_METRICS } from '../data/initialData';
import { computeCountdown, CountdownSnapshot } from '../utils/sastTime';

interface HeroSectionProps {
  onWatchLive: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onWatchLive }) => {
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

  return (
    <section id="home">
      {/* Full-Width Hero Banner with Untouched Landscape Image */}
      <div className="relative w-full overflow-hidden min-h-[480px] md:min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] flex items-stretch">
        <img
          src="/assets/aistudio/hero_sec__Landscape__05187ee2.png"
          alt="Cape Town Table Mountain twilight skyline and leadership portrait"
          className="absolute inset-0 w-full h-full object-cover object-[72%_top] md:object-top"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-12 md:pt-20 md:pb-10 lg:pt-24 lg:pb-12 flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end my-auto">
            {/* Left Column: White Typography & CTAs */}
            <div className="md:col-span-6 lg:col-span-7 md:self-center">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-white/95 [text-shadow:0_1px_6px_rgba(6,16,36,0.75)] mb-2.5 sm:mb-3">
                Faith in God Ministries International · Cape Town Branch
              </p>
              <h1 className="font-display text-[clamp(2rem,4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_14px_rgba(6,16,36,0.75)] text-balance mb-4 sm:mb-5">
                Welcome to Champions World Assembly
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-white/95 [text-shadow:0_1px_8px_rgba(6,16,36,0.85)] leading-relaxed max-w-[54ch] mb-6 sm:mb-8">
                Bring them in, train them, and release them. Join a vibrant family in Cape
                Town building people, homes, and communities grounded in Christian values.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onWatchLive}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Live
                </button>
                <a
                  href="#events"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-semibold text-white bg-white/15 backdrop-blur-sm border border-white/50 hover:bg-white/25 transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" />
                  Upcoming Events
                </a>
              </div>
            </div>

            {/* Right Column: Compact 2x Smaller & 2x Glossy Transparent Countdown below Leadership Portrait */}
            <div className="md:col-span-6 lg:col-span-5 flex md:justify-end items-end md:pt-44 lg:pt-56 xl:pt-64">
              <div className="relative w-full max-w-[300px] sm:max-w-[310px] overflow-hidden bg-[#091830]/35 backdrop-blur-md border border-white/30 rounded-xl p-3 sm:p-3.5 text-white shadow-[0_10px_30px_rgba(4,12,28,0.35),inset_0_1px_0_rgba(255,255,255,0.38)]">
                {/* Subtle glossy top sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-transparent"
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-white/20">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-[11px] font-medium text-white/90 flex items-center gap-1 leading-tight">
                        <Clock className="w-3 h-3 text-[#F87171] shrink-0" />
                        <span className="truncate">{snapshot.targetLabel}</span>
                      </p>
                      <p className="text-[11px] sm:text-xs font-semibold text-white mt-0.5 truncate">
                        {snapshot.targetDateFormatted}
                      </p>
                    </div>
                  </div>

                  {/* Compact Segmented Toggle */}
                  <div
                    role="group"
                    aria-label="Countdown Target"
                    className="grid grid-cols-2 gap-1 p-0.5 mt-2 bg-white/10 border border-white/20 rounded-md"
                  >
                    <button
                      type="button"
                      onClick={() => setCountdownMode('sunday')}
                      className={`px-2 py-1 text-[10px] font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                        countdownMode === 'sunday'
                          ? 'bg-[#DC2626] text-white shadow-xs'
                          : 'text-white/85 hover:text-white'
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
                          : 'text-white/85 hover:text-white'
                      }`}
                    >
                      Regional Conference
                    </button>
                  </div>

                  {/* Compact 4-Unit Countdown Grid */}
                  <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                    {[
                      { label: 'Days', value: pad(snapshot.days) },
                      { label: 'Hours', value: pad(snapshot.hours) },
                      { label: 'Min', value: pad(snapshot.minutes) },
                      { label: 'Sec', value: pad(snapshot.seconds) },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="bg-white/12 border border-white/20 rounded-lg py-1.5 px-1 text-center"
                      >
                        <div className="font-mono-tabular text-base sm:text-lg font-bold text-white leading-tight [text-shadow:0_1px_4px_rgba(0,0,0,0.45)]">
                          {unit.value}
                        </div>
                        <div className="text-[10px] font-medium text-white/85 mt-0.5">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {snapshot.isServiceWindowNow && countdownMode === 'sunday' && (
                    <div className="mt-2 pt-2 border-t border-white/20 flex items-center justify-between gap-2 text-[10px] font-medium text-white/95">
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
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width About & Global-to-Local 4-Metric Impact Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div id="about">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
                Global Vision · Local Roots
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight text-balance">
                Building faith, family, and posterity.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base text-[#4B5563] leading-relaxed">
                FIG Cape Town is a thriving local assembly of Faith in God Ministries
                International—a global Christian ministry serving families, young people,
                communities, and nations through worship, discipleship, missions,
                humanitarian work, and leadership development. Connected to our Global HQ in
                Harare, Zimbabwe, our Western Cape assembly brings people together across
                Maitland, Woodstock, and surrounding campuses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm"
              >
                <div className="font-display font-mono-tabular text-3xl sm:text-4xl font-extrabold text-[#1E3A8A] tracking-tight">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-[#4B5563] mt-2">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
