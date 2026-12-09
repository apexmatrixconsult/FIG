import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Play } from 'lucide-react';
import { GENERATED_IMAGES, IMPACT_METRICS } from '../data/initialData';
import { computeCountdown, CountdownSnapshot } from '../utils/sastTime';
import { ResilientImage } from './ResilientImage';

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
    <section id="home" className="pt-8 pb-16 sm:pt-12 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Narrative & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#1E3A8A] mb-3">
                Faith in God Ministries International · Cape Town Branch
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#111827] text-balance mb-5">
                Welcome home to FIG Cape Town.
              </h1>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[60ch] mb-8">
                Bring them in, train them, and release them. Join a vibrant family in Cape
                Town building people, homes, and communities grounded in Christian values.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <button
                  type="button"
                  onClick={onWatchLive}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Live
                </button>
                <a
                  href="#events"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#1E3A8A] bg-white border border-[#E5E7EB] hover:border-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" />
                  Upcoming Events
                </a>
              </div>
            </div>

            {/* Real-Time SAST Countdown Widget */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
                <div>
                  <p className="text-xs font-medium text-[#4B5563] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>{snapshot.targetLabel}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#111827] mt-0.5">
                    {snapshot.targetDateFormatted}
                  </p>
                </div>

                {/* Toggle between Sunday Celebration & Regional Conference */}
                <div
                  role="group"
                  aria-label="Countdown Target"
                  className="inline-flex items-center p-1 bg-[#FAF9F6] border border-[#E5E7EB] rounded-lg self-start sm:self-auto shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setCountdownMode('sunday')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      countdownMode === 'sunday'
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    Sunday Service
                  </button>
                  <button
                    type="button"
                    onClick={() => setCountdownMode('conference')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      countdownMode === 'conference'
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    Regional Conference
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3 pt-4">
                {[
                  { label: 'Days', value: pad(snapshot.days) },
                  { label: 'Hours', value: pad(snapshot.hours) },
                  { label: 'Minutes', value: pad(snapshot.minutes) },
                  { label: 'Seconds', value: pad(snapshot.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl py-3 px-2 text-center"
                  >
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#111827]">
                      {unit.value}
                    </div>
                    <div className="text-xs font-medium text-[#4B5563] mt-0.5">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>

              {snapshot.isServiceWindowNow && countdownMode === 'sunday' && (
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-medium text-[#1E3A8A]">
                  <span>Sunday Celebration is currently in session in Maitland.</span>
                  <button
                    type="button"
                    onClick={onWatchLive}
                    className="font-semibold text-[#DC2626] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Open Media Hub
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right 16:9 / Full-Height Cape Town Sanctuary Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-sm">
              <ResilientImage
                src={GENERATED_IMAGES.hero}
                alt="FIG Cape Town congregation worshipping together in sunlit Maitland sanctuary"
                title="FIG Cape Town Sanctuary"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-white">
                <p className="text-xs font-medium text-white/85 flex items-center gap-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#F87171]" />
                  <span>13 8th Avenue, Maitland, Cape Town · Sundays 09:30 SAST</span>
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-white">
                  Building faith, family, and posterity in the Mother City.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width About & Global-to-Local 4-Metric Impact Strip */}
        <div id="about" className="mt-14 pt-12 border-t border-[#E5E7EB]">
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
