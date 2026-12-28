import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Users, X } from 'lucide-react';
import { EventCategory, EventItem } from '../types/church';
import { ModalDialog } from './ModalDialog';

interface EventsSectionProps {
  events: EventItem[];
  onSubmitRsvp: (payload: {
    eventId: string;
    eventTitle: string;
    fullName: string;
    email: string;
    phone: string;
    guests: number;
    note: string;
  }) => void;
}

const CATEGORIES: EventCategory[] = ['All', 'Conference', 'Youth', 'Ladies', 'Community'];

export const EventsSection: React.FC<EventsSectionProps> = ({
  events,
  onSubmitRsvp,
}) => {
  const [activeCategory, setActiveCategory] = useState<EventCategory>('All');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedName, setConfirmedName] = useState('');

  const filteredEvents =
    activeCategory === 'All'
      ? events
      : events.filter((evt) => evt.category === activeCategory);

  const openModal = (evt: EventItem) => {
    setSelectedEvent(evt);
    setConfirmedName('');
    setErrorMsg('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    onSubmitRsvp({
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      fullName: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      guests: Math.min(10, Math.max(1, guests)),
      note: note.trim(),
    });

    setConfirmedName(trimmedName);
    setFullName('');
    setEmail('');
    setPhone('');
    setGuests(1);
    setNote('');
    setErrorMsg('');
  };

  return (
    <section id="events" className="below-fold-section py-16 sm:py-20 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
              Cape Town Gatherings
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
              Upcoming services, rallies & conferences.
            </h2>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter Cape Town events by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl self-start"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-2xl p-10 text-center">
            <p className="text-base font-medium text-[#111827]">
              No upcoming gatherings listed under {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-3 text-sm font-semibold text-[#DC2626] hover:underline cursor-pointer"
            >
              Show all Cape Town gatherings
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((evt) => (
              <article
                key={evt.id}
                className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-2xl p-5 sm:p-7 flex flex-col justify-between shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-md"
              >
                <div>
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B5563] mb-3">
                    <span className="font-semibold text-[#DC2626]">{evt.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{evt.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{evt.timeSast}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#111827] mb-2">
                    {evt.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
                    {evt.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#4B5563] space-y-1">
                    <p className="flex items-center gap-1.5 font-medium text-[#111827]">
                      <MapPin className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" />
                      <span>{evt.venue}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#4B5563] shrink-0" />
                      <span className="font-mono-tabular">{evt.rsvpCount}</span>
                      <span>confirmed attending</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(evt)}
                    className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    Details &amp; RSVP
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Details & RSVP Modal */}
      <ModalDialog
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        labelledBy="event-rsvp-title"
        maxWidthClass="max-w-lg"
      >
        {selectedEvent && (
          <>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold text-[#DC2626] mb-1">
                  {selectedEvent.category} · {selectedEvent.dateLabel}
                </p>
                <h3
                  id="event-rsvp-title"
                  className="font-display text-2xl font-bold text-[#111827]"
                >
                  {selectedEvent.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event modal"
                className="w-9 h-9 rounded-full border border-[#E5E7EB] text-[#4B5563] hover:text-[#111827] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-4 text-xs sm:text-sm text-[#4B5563] space-y-1.5 mb-5">
              <p className="flex items-center gap-2 text-[#111827] font-medium">
                <Clock className="w-4 h-4 text-[#DC2626]" />
                <span>
                  {selectedEvent.dateLabel} · {selectedEvent.timeSast}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1E3A8A]" />
                <span>{selectedEvent.venue}</span>
              </p>
              {selectedEvent.highlightNote && (
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#1E3A8A]" />
                  <span>{selectedEvent.highlightNote}</span>
                </p>
              )}
            </div>

            <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
              {selectedEvent.description}
            </p>

            {confirmedName ? (
              <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#1E3A8A] mx-auto mb-3" />
                <h4 className="font-display text-lg font-bold text-[#111827]">
                  RSVP Confirmed, {confirmedName}
                </h4>
                <p className="text-sm text-[#4B5563] mt-1.5">
                  Your seat reservation for {selectedEvent.title} has been recorded. We look
                  forward to welcoming you in Cape Town.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="mt-5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <h4 className="font-display text-sm font-bold text-[#111827]">
                  Reserve Your Seat
                </h4>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#111827] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Thabo Mokoena"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#111827] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.co.za"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#111827] mb-1">
                      Mobile / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+27 82 000 0000"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#111827] mb-1">
                      Party Size
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value) || 1)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm font-mono-tabular text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#111827] mb-1">
                      Optional Note or Transport Request
                    </label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Campus shuttle or Arrow Kids check-in"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer"
                  >
                    Confirm RSVP
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </ModalDialog>
    </section>
  );
};
