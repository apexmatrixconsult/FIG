import React from 'react';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { INITIAL_MINISTRIES } from '../data/initialData';
import { MinistriesSection } from './MinistriesSection';

interface MinistriesPageProps {
  onBackHome: () => void;
  onConnectMinistry: (ministryName: string) => void;
  onPlanVisit: () => void;
}

export const MinistriesPage: React.FC<MinistriesPageProps> = ({
  onBackHome,
  onConnectMinistry,
  onPlanVisit,
}) => {
  return (
    <div id="ministries">
      {/* Editorial Header Banner */}
      <section className="bg-gradient-to-br from-[#071A36] via-[#0B234A] to-[#1E3A8A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/85 hover:text-white mb-6 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <p className="text-xs font-semibold tracking-wider uppercase text-[#F87171] mb-2.5">
            Core Ministries · Cape Town
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-balance max-w-3xl">
            Equipping every generation in Cape Town.
          </h1>
          <p className="text-base sm:text-lg text-white/85 mt-4 max-w-2xl leading-relaxed">
            From Kingdom Woman and Real Man fellowships to Youth Fire campus hubs and
            Arrow Kids Sunday classrooms, there is a thriving discipleship community built
            for your household.
          </p>
        </div>
      </section>

      {/* 4 Core Ministries Grid + Interactive Detail Modal */}
      <MinistriesSection onConnectMinistry={onConnectMinistry} hideHeading />

      {/* Weekly Ministry Rhythm & Campus Integration */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-1.5">
                Weekly Gathering Schedule
              </p>
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Connect Across Maitland, Woodstock &amp; Campus Hubs
              </h2>
            </div>
            <button
              type="button"
              onClick={onPlanVisit}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              Plan Your Visit
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-6">
            {INITIAL_MINISTRIES.map((ministry) => (
              <div
                key={ministry.id}
                className="p-5 rounded-xl bg-[#FAF9F6] border border-[#E5E7EB] flex flex-col justify-between gap-3 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-sm"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    {ministry.name}
                  </h3>
                  <p className="text-xs text-[#4B5563] mt-1">{ministry.leaders}</p>
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm text-[#4B5563]">
                  <p className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-[#DC2626] mt-0.5 shrink-0" />
                    <span>{ministry.meetingSchedule}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                    <span>{ministry.venue}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
