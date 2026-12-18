import React, { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Pause, Play, Radio, Volume2 } from 'lucide-react';
import {
  BISHOP_CHAPFIKA_LIVE_URL,
  BISHOP_CHAPFIKA_THUMBNAIL,
  GENERATED_IMAGES,
} from '../data/initialData';
import { BroadcastItem } from '../types/church';
import { ResilientImage } from './ResilientImage';

interface MediaHubSectionProps {
  broadcasts: BroadcastItem[];
  requestedMode: 'live' | 'archive';
  onModeChange: (mode: 'live' | 'archive') => void;
}

export const MediaHubSection: React.FC<MediaHubSectionProps> = ({
  broadcasts,
  requestedMode,
  onModeChange,
}) => {
  const [selectedId, setSelectedId] = useState<string>(broadcasts[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(18);

  const activeBroadcast =
    broadcasts.find((b) => b.id === selectedId) || broadcasts[0];

  const externalStreamUrl =
    requestedMode === 'live'
      ? BISHOP_CHAPFIKA_LIVE_URL
      : activeBroadcast?.youtubeUrl;

  const displayTitle =
    requestedMode === 'live'
      ? 'Building Posterity: Foundations That Outlast Generations'
      : activeBroadcast?.title || '';

  const displaySubtitle =
    requestedMode === 'live'
      ? 'Bishop Chapfika · Psalm 78:4–7 · Matthew 7:24–25'
      : `${activeBroadcast?.speaker || ''} · ${activeBroadcast?.scripture || ''}`;

  const topContextLabel =
    requestedMode === 'live'
      ? 'Bishop Chapfika YouTube Live · Sundays 09:30 SAST'
      : `${activeBroadcast?.series || ''} · ${activeBroadcast?.dateLabel || ''}`;

  const topDurationLabel =
    requestedMode === 'live' ? 'YouTube Live' : activeBroadcast?.duration || '';

  useEffect(() => {
    if (!isPlaying || externalStreamUrl) return;
    const interval = window.setInterval(() => {
      setProgressPct((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, externalStreamUrl]);

  const handleSelectBroadcast = (item: BroadcastItem) => {
    setSelectedId(item.id);
    setProgressPct(0);
    setIsPlaying(!item.youtubeUrl);
    onModeChange('archive');
  };

  return (
    <section id="watch-live" className="py-16 sm:py-20 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
              Media &amp; Broadcast Hub
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
              Watch service online — Live ready.
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mt-2">
              Sundays 09:30 SAST · Wednesdays 18:30 SAST · Streaming from Maitland, Cape Town
            </p>
          </div>

          <div
            role="group"
            aria-label="Broadcast Mode"
            className="inline-flex items-center p-1 bg-[#FAF9F6] border border-[#E5E7EB] rounded-lg self-start shrink-0"
          >
            <button
              type="button"
              onClick={() => {
                onModeChange('live');
                setIsPlaying(false);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                requestedMode === 'live'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <Radio className="w-4 h-4" />
              Live Broadcast
            </button>
            <button
              type="button"
              onClick={() => onModeChange('archive')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                requestedMode === 'archive'
                  ? 'bg-[#1E3A8A] text-white'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              Latest Archive
            </button>
          </div>
        </div>

        {/* Main Player + Archive Playlist Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Player Canvas */}
          <div className="lg:col-span-8 bg-[#FAF9F6] border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
            <div className="relative aspect-video bg-[#111827] overflow-hidden">
              <ResilientImage
                src={
                  requestedMode === 'live'
                    ? BISHOP_CHAPFIKA_THUMBNAIL
                    : activeBroadcast?.thumbnailUrl || GENERATED_IMAGES.watchLiveStage
                }
                alt="Bishop Chapfika Fight To Finish broadcast thumbnail"
                title={displayTitle}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25 sm:from-black/80 sm:via-black/20 sm:to-transparent" />

              {/* Top Context Bar */}
              <div className="absolute top-2.5 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-3 text-[11px] sm:text-xs font-medium text-white/95">
                <span className="truncate [text-shadow:0_1px_4px_rgba(0,0,0,0.75)]">
                  {topContextLabel}
                </span>
                <span className="font-mono-tabular whitespace-nowrap shrink-0 [text-shadow:0_1px_4px_rgba(0,0,0,0.75)]">
                  {topDurationLabel}
                </span>
              </div>

              {/* Center Play Control */}
              <div className="absolute inset-0 flex items-center justify-center">
                {externalStreamUrl ? (
                  <a
                    href={externalStreamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Watch Bishop Chapfika live stream on YouTube"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white flex items-center justify-center shadow-lg transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause broadcast player' : 'Play broadcast player'}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white flex items-center justify-center shadow-lg transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
                    )}
                  </button>
                )}
              </div>

              {/* Desktop / Tablet (640px+): Bottom Title & Stream Action Overlay */}
              <div className="hidden sm:block absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-display text-xl lg:text-2xl font-bold text-white leading-snug">
                  {displayTitle}
                </h3>
                <p className="text-sm text-white/90 mt-1">{displaySubtitle}</p>

                {externalStreamUrl ? (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={externalStreamUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Watch on YouTube Live</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-xs text-white/85">
                      @austinechapfika · Live Streams Channel
                    </span>
                  </div>
                ) : (
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="text-xs font-semibold text-white/95 hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      {isPlaying ? 'Pause' : 'Play'}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={progressPct}
                      onChange={(e) => setProgressPct(Number(e.target.value))}
                      aria-label="Broadcast playback position"
                      className="w-full accent-[#DC2626] cursor-pointer h-1.5"
                    />
                    <span className="font-mono-tabular text-xs text-white/85 whitespace-nowrap">
                      {isPlaying ? 'Playing' : 'Ready'} · {progressPct}%
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile (<640px): Dedicated Details & Controls Strip Below Video */}
            <div className="sm:hidden p-4 bg-[#FAF9F6] border-t border-[#E5E7EB]">
              <h3 className="font-display text-lg font-bold text-[#111827] leading-snug">
                {displayTitle}
              </h3>
              <p className="text-xs text-[#4B5563] mt-1">{displaySubtitle}</p>

              {externalStreamUrl ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                  <a
                    href={externalStreamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>Watch on YouTube Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[11px] text-[#4B5563]">
                    @austinechapfika · Live Streams
                  </span>
                </div>
              ) : (
                <div className="mt-3 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={progressPct}
                    onChange={(e) => setProgressPct(Number(e.target.value))}
                    aria-label="Broadcast playback position"
                    className="w-full accent-[#DC2626] cursor-pointer h-1.5"
                  />
                  <span className="font-mono-tabular text-[11px] text-[#4B5563] whitespace-nowrap shrink-0">
                    {progressPct}%
                  </span>
                </div>
              )}
            </div>

            {/* Sermon Notes & Scripture Drawer below player */}
            {activeBroadcast && (
              <div className="p-4 sm:p-6 bg-white border-t border-[#E5E7EB]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1E3A8A]">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Message Notes &amp; Study Guide</span>
                  </div>
                  <span className="text-xs font-medium text-[#4B5563]">
                    {activeBroadcast.scripture}
                  </span>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-4">
                  {activeBroadcast.summary}
                </p>
                <ul className="space-y-2">
                  {activeBroadcast.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#111827] flex items-start gap-2.5"
                    >
                      <span className="font-mono-tabular text-xs font-bold text-[#DC2626] mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Archive Playlist */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
              <h3 className="font-display text-base font-bold text-[#111827]">
                Recent Sermons &amp; Worship
              </h3>
              <span className="text-xs font-medium text-[#4B5563]">
                {broadcasts.length} Sessions
              </span>
            </div>

            {broadcasts.map((item) => {
              const isSelected =
                item.id === activeBroadcast?.id && requestedMode === 'archive';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectBroadcast(item)}
                  className={`w-full text-left p-4 rounded-xl border transition-[transform,border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                    isSelected
                      ? 'bg-[#FAF9F6] border-[#1E3A8A]'
                      : 'bg-white border-[#E5E7EB] hover:border-[#DC2626]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4B5563] mb-1.5">
                    <span className="truncate">{item.dateLabel}</span>
                    <span className="font-mono-tabular shrink-0">{item.duration}</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-[#111827] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#4B5563] mt-1">{item.speaker}</p>
                  <div className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#DC2626]">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{isSelected && isPlaying ? 'Now Playing' : 'Play Session'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
