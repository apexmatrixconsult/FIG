import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { computeCountdown, CountdownSnapshot } from '../utils/sastTime';

interface ServiceCountdownProps {
  wideCompact: boolean;
  onWatchLive: () => void;
}

const pad = (val: number) => String(val).padStart(2, '0');

export const ServiceCountdown: React.FC<ServiceCountdownProps> = ({
  wideCompact,
  onWatchLive,
}) => {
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

  return (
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
};
