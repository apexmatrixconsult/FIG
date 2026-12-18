import React, { useState } from 'react';
import { ArrowRight, Calendar, MapPin, Users, X } from 'lucide-react';
import { INITIAL_MINISTRIES } from '../data/initialData';
import { MinistryInfo } from '../types/church';
import { ModalDialog } from './ModalDialog';
import { ResilientImage } from './ResilientImage';

interface MinistriesSectionProps {
  onConnectMinistry: (ministryName: string) => void;
  hideHeading?: boolean;
}

export const MinistriesSection: React.FC<MinistriesSectionProps> = ({
  onConnectMinistry,
  hideHeading = false,
}) => {
  const [selectedMinistry, setSelectedMinistry] = useState<MinistryInfo | null>(null);

  return (
    <section
      id={hideHeading ? undefined : 'ministries'}
      className={hideHeading ? 'py-12 sm:py-16' : 'py-16 sm:py-20 border-t border-[#E5E7EB]'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
              Core Ministries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
              Equipping every generation in Cape Town.
            </h2>
            <p className="text-base text-[#4B5563] mt-3 leading-relaxed">
              Whether you are raising a family, leading in the marketplace, or studying at
              UCT, CPUT, or UWC, there is a discipleship community built for you.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INITIAL_MINISTRIES.map((ministry) => (
            <article
              key={ministry.id}
              className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-md"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#FAF9F6]">
                  <ResilientImage
                    src={ministry.imageUrl}
                    alt={`${ministry.name} in Cape Town`}
                    title={ministry.name}
                    className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#4B5563] mb-1.5">
                    {ministry.tagline}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#111827] mb-2.5">
                    {ministry.name}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {ministry.description}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedMinistry(ministry)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-[#DC2626] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] rounded"
                >
                  <span>Explore Ministry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Explore Ministry Modal */}
      <ModalDialog
        isOpen={!!selectedMinistry}
        onClose={() => setSelectedMinistry(null)}
        labelledBy="ministry-modal-title"
        maxWidthClass="max-w-xl"
        panelClassName="p-0"
      >
        {selectedMinistry && (
          <>
            <div className="aspect-[16/9] relative overflow-hidden bg-[#FAF9F6]">
              <ResilientImage
                src={selectedMinistry.imageUrl}
                alt={selectedMinistry.name}
                title={selectedMinistry.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedMinistry(null)}
                aria-label="Close ministry details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#111827] flex items-center justify-center shadow hover:bg-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <p className="text-xs font-medium text-[#DC2626] mb-1">
                {selectedMinistry.tagline}
              </p>
              <h3
                id="ministry-modal-title"
                className="font-display text-2xl font-bold text-[#111827] mb-3"
              >
                {selectedMinistry.name}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
                {selectedMinistry.description}
              </p>

              <dl className="space-y-3 py-4 border-y border-[#E5E7EB] text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#111827]">Cape Town Gathering Times</dt>
                    <dd className="text-[#4B5563]">{selectedMinistry.meetingSchedule}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#111827]">Venue</dt>
                    <dd className="text-[#4B5563]">{selectedMinistry.venue}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#111827]">Ministry Leadership</dt>
                    <dd className="text-[#4B5563]">{selectedMinistry.leaders}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5">
                <h4 className="font-display text-sm font-bold text-[#111827] mb-2.5">
                  Focus Areas
                </h4>
                <ul className="space-y-2">
                  {selectedMinistry.focusAreas.map((area, idx) => (
                    <li key={idx} className="text-sm text-[#4B5563] flex items-start gap-2">
                      <span className="font-mono-tabular text-xs font-bold text-[#DC2626] mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedMinistry(null)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedMinistry.name;
                    setSelectedMinistry(null);
                    onConnectMinistry(name);
                  }}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors duration-200 cursor-pointer"
                >
                  Connect with {selectedMinistry.name}
                </button>
              </div>
            </div>
          </>
        )}
      </ModalDialog>
    </section>
  );
};
