export interface CountdownSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetLabel: string;
  targetDateFormatted: string;
  isServiceWindowNow: boolean;
}

const SAST_OFFSET_MS = 2 * 60 * 60 * 1000; // UTC+2 (South Africa Standard Time)

function toSastParts(utcMs: number) {
  const shifted = new Date(utcMs + SAST_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth(),
    date: shifted.getUTCDate(),
    dayOfWeek: shifted.getUTCDay(), // 0 = Sunday
    hours: shifted.getUTCHours(),
    minutes: shifted.getUTCMinutes(),
    seconds: shifted.getUTCSeconds(),
  };
}

function fromSastPartsToUtcMs(
  year: number,
  month: number,
  date: number,
  hours: number,
  minutes: number,
  seconds = 0
): number {
  return Date.UTC(year, month, date, hours, minutes, seconds) - SAST_OFFSET_MS;
}

export function getNextSundayServiceUtcMs(nowUtcMs: number): {
  targetUtcMs: number;
  isLiveWindow: boolean;
} {
  const sast = toSastParts(nowUtcMs);

  // Sunday service window: Sunday 09:30 - 11:30 SAST
  const isSunday = sast.dayOfWeek === 0;
  const minutesSinceMidnight = sast.hours * 60 + sast.minutes;
  const isLiveWindow = isSunday && minutesSinceMidnight >= 9 * 60 + 30 && minutesSinceMidnight < 11 * 60 + 30;

  let daysUntilSunday = (7 - sast.dayOfWeek) % 7;
  if (isSunday && minutesSinceMidnight >= 9 * 60 + 30) {
    daysUntilSunday = 7;
  }

  const targetUtcMs = fromSastPartsToUtcMs(
    sast.year,
    sast.month,
    sast.date + daysUntilSunday,
    9,
    30,
    0
  );

  return { targetUtcMs, isLiveWindow };
}

export function getNextRegionalConferenceUtcMs(nowUtcMs: number): number {
  // Always target a future Southern Africa Regional Conference window (next upcoming quarterly conference weekend)
  const sast = toSastParts(nowUtcMs);
  // Schedule next Regional Conference 24 days from a stable quarter anchor or upcoming Friday 18:00 SAST at least 14 days ahead
  const baseAnchor = fromSastPartsToUtcMs(2027, 2, 26, 18, 0, 0); // 26 March 2027 18:00 SAST
  if (baseAnchor > nowUtcMs + 2 * 24 * 60 * 60 * 1000) {
    return baseAnchor;
  }
  // Roll forward by 90 days if passed
  const daysToAdd = 21 + ((5 - sast.dayOfWeek + 7) % 7);
  return fromSastPartsToUtcMs(sast.year, sast.month, sast.date + daysToAdd, 18, 0, 0);
}

export function formatSastDate(utcMs: number): string {
  return new Intl.DateTimeFormat('en-ZA', {
    timeZone: 'Africa/Johannesburg',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(utcMs));
}

export function computeCountdown(
  mode: 'sunday' | 'conference',
  nowUtcMs: number = Date.now()
): CountdownSnapshot {
  if (mode === 'sunday') {
    const { targetUtcMs, isLiveWindow } = getNextSundayServiceUtcMs(nowUtcMs);
    const diff = Math.max(0, targetUtcMs - nowUtcMs);
    const totalSeconds = Math.floor(diff / 1000);
    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
      targetLabel: 'Next Sunday Celebration · 09:30 SAST',
      targetDateFormatted: `${formatSastDate(targetUtcMs)} · Maitland Sanctuary`,
      isServiceWindowNow: isLiveWindow,
    };
  }

  const confUtcMs = getNextRegionalConferenceUtcMs(nowUtcMs);
  const diff = Math.max(0, confUtcMs - nowUtcMs);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    targetLabel: 'Southern Africa Regional Conference · 18:00 SAST',
    targetDateFormatted: `${formatSastDate(confUtcMs)} · Cape Town Hub`,
    isServiceWindowNow: false,
  };
}
