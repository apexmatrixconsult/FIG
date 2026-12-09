import React, { useEffect, useState } from 'react';
import { BookOpen, Pause, Play, Radio, Volume2 } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/initialData';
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

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setProgressPct((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const handleSelectBroadcast = (item: BroadcastItem) => {
    setSelectedId(item.id);
    setProgressPct(0);
    setIsPlaying(true);
    onModeChange('archive');
  };

  return (
    <section id="watch-live" className="py-16 sm:py-20 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
              Media & Broadcast Hub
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
                setIsPlaying(true);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                    ? GENERATED_IMAGES.watchLiveStage
                    : activeBroadcast?.thumbnailUrl || GENERATED_IMAGES.watchLiveStage
                }
                alt="FIG Cape Town sanctuary broadcast stage"
                title={activeBroadcast?.title || 'FIG Cape Town Sunday Broadcast'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

              {/* Top Overlay Context */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-4 text-xs font-medium text-white/90">
                <span>
                  {requestedMode === 'live'
                    ? 'Cape Town Live Stream · Sundays 09:30 SAST'
                    : `${activeBroadcast?.series} · ${activeBroadcast?.dateLabel}`}
                </span>
                <span className="font-mono-tabular">
                  {requestedMode === 'live' ? '1080p SAST' : activeBroadcast?.duration}
                </span>
              </div>

              {/* Center Play Control */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause broadcast player' : 'Play broadcast player'}
                  className="w-16 h-16 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7 fill-current" />
                  ) : (
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  )}
                </button>
              </div>

              {/* Bottom Title & Scrubber */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                  {requestedMode === 'live'
                    ? 'Sunday Celebration & Midweek Word — Cape Town Stream'
                    : activeBroadcast?.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {requestedMode === 'live'
                    ? 'Live feed activates Sundays 09:30 SAST and Wednesdays 18:30 SAST'
                    : `${activeBroadcast?.speaker} · ${activeBroadcast?.scripture}`}
                </p>

                {/* Interactive Scrubber */}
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
              </div>
            </div>

            {/* Sermon Notes & Scripture Drawer below player */}
            {activeBroadcast && (
              <div className="p-6 bg-white border-t border-[#E5E7EB]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1E3A8A]">
                    <BookOpen className="w-4 h-4" />
                    <span>Message Notes & Study Guide</span>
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
                      <span className="font-mono-tabular text-xs font-bold text-[#DC2626] mt-0.5">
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
                Recent Sermons & Worship
              </h3>
              <span className="text-xs font-medium text-[#4B5563]">
                {broadcasts.length} Sessions
              </span>
            </div>

            {broadcasts.map((item) => {
              const isSelected = item.id === activeBroadcast?.id && requestedMode === 'archive';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectBroadcast(item)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#FAF9F6] border-[#1E3A8A]'
                      : 'bg-white border-[#E5E7EB] hover:border-[#DC2626]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4B5563] mb-1.5">
                    <span>{item.dateLabel}</span>
                    <span className="font-mono-tabular">{item.duration}</span>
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
