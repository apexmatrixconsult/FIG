import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CHAMPIONS_BANNER_MANDATE } from '../data/initialData';

interface LoadingScreenProps {
  onComplete: () => void;
}

const ROLLING_PHRASES = [
  'Raising Champions',
  'Unlocking Potential',
  'Prophetic Direction',
  'Uncommon Excellence',
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReduced ? 700 : 2400;
    const exitDurationMs = prefersReduced ? 140 : 280;

    const fadeTimer = window.setTimeout(() => {
      if (completedRef.current) return;
      setExiting(true);
      const unmountTimer = window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }, exitDurationMs);
      timersRef.current.push(unmountTimer);
    }, holdMs);

    timersRef.current.push(fadeTimer);

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (completedRef.current || exiting) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setExiting(true);
    const skipTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 180);
    timersRef.current.push(skipTimer);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Champions World Assembly"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#061630] via-[#0B2249] to-[#0E2D63] text-white px-6 transition-opacity duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Dual-Logo Lockup */}
      <div className="flex items-center gap-3.5 mb-8">
        <span className="inline-flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full bg-white/95 p-0.5 shadow-lg shrink-0">
          <img
            src="/assets/aistudio/Champions_Logo_a07661ef.PNG"
            alt="Champions World Assembly emblem"
            decoding="async"
            className="w-[118%] h-[118%] max-w-none object-contain"
          />
        </span>
        <span aria-hidden="true" className="h-9 w-px bg-white/25 shrink-0" />
        <span className="inline-flex items-center justify-center h-11 w-[124px] sm:h-12 sm:w-[138px] overflow-hidden rounded-md bg-white/95 px-1.5 shadow-lg shrink-0">
          <img
            src="/assets/aistudio/Fig_Logo_f11e4faa.png"
            alt="Faith in God Ministries International logo"
            decoding="async"
            className="w-[122%] max-w-none h-auto"
          />
        </span>
      </div>

      {/* Primary Title */}
      <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-center text-white text-balance leading-[1.08]">
        Champions World Assembly
      </h1>

      {/* Rolling Phrase Reel (exact intrinsic height, no flex-stretch clipping) */}
      <div
        aria-hidden="true"
        className="mt-4 h-10 sm:h-12 overflow-hidden w-full max-w-md"
      >
        <div className="animate-cwa-word-roll">
          {ROLLING_PHRASES.map((phrase) => (
            <div
              key={phrase}
              className="h-10 sm:h-12 flex items-center justify-center font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#F87171] whitespace-nowrap"
            >
              {phrase}
            </div>
          ))}
        </div>
      </div>

      {/* Anchor Scripture Line */}
      <p className="mt-4 text-xs sm:text-sm text-white/80 tracking-wide text-center">
        Faith in God Ministries International · Cape Town · {CHAMPIONS_BANNER_MANDATE.scripture}
      </p>

      {/* Hairline Progress Sweep */}
      <div className="mt-8 w-44 sm:w-56 h-0.5 bg-white/15 rounded-full overflow-hidden">
        <div className="animate-cwa-progress h-full w-full bg-[#DC2626] rounded-full" />
      </div>

      {/* Quiet Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="mt-8 px-4 py-1.5 text-xs font-medium text-white/70 hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
      >
        Skip Intro
      </button>
    </div>,
    document.body
  );
};
