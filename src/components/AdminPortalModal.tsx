import React, { useState } from 'react';
import { Lock, LogOut, Plus, Trash2, X } from 'lucide-react';
import {
  BroadcastItem,
  EventItem,
  GivingPledge,
  RsvpRecord,
  VisitInquiry,
} from '../types/church';

interface AdminPortalModalProps {
  isOpen: boolean;
  isAuthenticated: boolean;
  onLogin: (authenticated: boolean) => void;
  onClose: () => void;
  events: EventItem[];
  broadcasts: BroadcastItem[];
  rsvps: RsvpRecord[];
  visits: VisitInquiry[];
  pledges: GivingPledge[];
  onAddEvent: (event: EventItem) => void;
  onDeleteEvent: (id: string) => void;
  onAddBroadcast: (broadcast: BroadcastItem) => void;
}

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({
  isOpen,
  isAuthenticated,
  onLogin,
  onClose,
  events,
  broadcasts,
  rsvps,
  visits,
  pledges,
  onAddEvent,
  onDeleteEvent,
  onAddBroadcast,
}) => {
  const [email, setEmail] = useState('admin@figmin.org');
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'rsvps' | 'visits' | 'pledges' | 'manage'>('rsvps');

  // New event form state
  const [evtTitle, setEvtTitle] = useState('');
  const [evtCategory, setEvtCategory] = useState<EventItem['category']>('Community');
  const [evtDate, setEvtDate] = useState('');
  const [evtTime, setEvtTime] = useState('09:30 SAST');
  const [evtVenue, setEvtVenue] = useState('13 8th Ave, Maitland, Cape Town');
  const [evtSummary, setEvtSummary] = useState('');

  // New broadcast form state
  const [bTitle, setBTitle] = useState('');
  const [bSpeaker, setBSpeaker] = useState('Pastor Simba Moyo');
  const [bScripture, setBScripture] = useState('');

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === 'admin@figmin.org' &&
      passcode.trim() === 'FIGCPT2026'
    ) {
      setAuthError('');
      onLogin(true);
      return;
    }
    setAuthError('Invalid branch leader email or passcode.');
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle.trim() || !evtDate.trim()) return;
    onAddEvent({
      id: `evt-${Date.now()}`,
      title: evtTitle.trim(),
      category: evtCategory,
      dateLabel: evtDate.trim(),
      timeSast: evtTime.trim() || '09:30 SAST',
      venue: evtVenue.trim() || '13 8th Ave, Maitland, Cape Town',
      summary: evtSummary.trim() || 'Cape Town branch fellowship gathering.',
      description:
        evtSummary.trim() ||
        'Join our Faith in God Ministries International Cape Town congregation for worship and teaching.',
      rsvpCount: 0,
    });
    setEvtTitle('');
    setEvtDate('');
    setEvtSummary('');
  };

  const handleCreateBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bTitle.trim()) return;
    onAddBroadcast({
      id: `bcast-${Date.now()}`,
      title: bTitle.trim(),
      speaker: bSpeaker.trim() || 'FIG Cape Town Ministry Team',
      series: 'Cape Town Sunday Word',
      dateLabel: 'Newly Added Session',
      duration: '45:00',
      scripture: bScripture.trim() || 'Matthew 28:19–20',
      summary: 'Published via FIG Cape Town Admin Portal.',
      keyPoints: [
        'Recorded at 13 8th Avenue, Maitland Sanctuary.',
        'Available for study and household small groups across Cape Town.',
      ],
    });
    setBTitle('');
    setBScripture('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
    >
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-4xl w-full max-h-[90dvh] overflow-y-auto shadow-xl p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
          <div>
            <p className="text-xs font-semibold text-[#DC2626]">
              Branch Operations · Maitland & Woodstock
            </p>
            <h3
              id="admin-portal-title"
              className="font-display text-2xl font-bold text-[#111827]"
            >
              FIG Cape Town Admin Portal
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => onLogin(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-xs font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Portal"
              className="w-9 h-9 rounded-full border border-[#E5E7EB] text-[#4B5563] hover:text-[#111827] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!isAuthenticated ? (
          <form onSubmit={handleSignIn} className="max-w-md mx-auto py-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#1E3A8A] mb-2">
              <Lock className="w-5 h-5" />
              <span className="font-display font-bold text-lg text-[#111827]">
                Branch Leader Sign-In
              </span>
            </div>
            <p className="text-xs text-[#4B5563] bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-3">
              Leader access for reviewing Cape Town RSVPs, visitor care inquiries, and
              publishing events. Demo credentials:{' '}
              <span className="font-mono-tabular font-semibold text-[#111827]">
                admin@figmin.org
              </span>{' '}
              / passcode{' '}
              <span className="font-mono-tabular font-semibold text-[#111827]">
                FIGCPT2026
              </span>
              .
            </p>

            {authError && (
              <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Leader Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111827] mb-1">
                Branch Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@figmin.org');
                  setPasscode('FIGCPT2026');
                  setAuthError('');
                }}
                className="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                Fill Demo Credentials
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] cursor-pointer"
              >
                Sign In to Portal
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-5 space-y-6">
            {/* Summary Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-4">
                <div className="font-mono-tabular text-2xl font-bold text-[#1E3A8A]">
                  {rsvps.length}
                </div>
                <div className="text-xs text-[#4B5563]">Submitted RSVPs</div>
              </div>
              <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-4">
                <div className="font-mono-tabular text-2xl font-bold text-[#1E3A8A]">
                  {visits.length}
                </div>
                <div className="text-xs text-[#4B5563]">Visit Inquiries</div>
              </div>
              <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-4">
                <div className="font-mono-tabular text-2xl font-bold text-[#DC2626]">
                  {pledges.length}
                </div>
                <div className="text-xs text-[#4B5563]">Giving Pledges</div>
              </div>
              <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl p-4">
                <div className="font-mono-tabular text-2xl font-bold text-[#111827]">
                  {events.length}
                </div>
                <div className="text-xs text-[#4B5563]">Active Events</div>
              </div>
            </div>

            {/* Admin Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#FAF9F6] border border-[#E5E7EB] rounded-xl">
              {[
                { id: 'rsvps', label: `RSVPs (${rsvps.length})` },
                { id: 'visits', label: `Plan a Visit (${visits.length})` },
                { id: 'pledges', label: `Giving Pledges (${pledges.length})` },
                { id: 'manage', label: 'Manage Events & Media' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Views */}
            {activeTab === 'rsvps' && (
              <div className="space-y-3">
                {rsvps.length === 0 ? (
                  <p className="text-sm text-[#4B5563] py-6 text-center bg-[#FAF9F6] rounded-xl border border-[#E5E7EB]">
                    No new RSVPs recorded in this browser yet. Submit one from the Events
                    section to test.
                  </p>
                ) : (
                  rsvps.map((r) => (
                    <div
                      key={r.id}
                      className="p-4 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <p className="font-bold text-[#111827]">
                          {r.fullName} ·{' '}
                          <span className="font-mono-tabular text-[#DC2626]">
                            {r.guests} guest{r.guests > 1 ? 's' : ''}
                          </span>
                        </p>
                        <p className="text-xs text-[#4B5563]">
                          {r.eventTitle} · {r.email} {r.phone ? `· ${r.phone}` : ''}
                        </p>
                        {r.note && (
                          <p className="text-xs text-[#1E3A8A] mt-1">Note: {r.note}</p>
                        )}
                      </div>
                      <span className="text-xs font-mono-tabular text-[#4B5563]">
                        {new Date(r.createdAt).toLocaleDateString('en-ZA')}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'visits' && (
              <div className="space-y-3">
                {visits.length === 0 ? (
                  <p className="text-sm text-[#4B5563] py-6 text-center bg-[#FAF9F6] rounded-xl border border-[#E5E7EB]">
                    No visitor inquiries submitted yet. Use “Plan Your Visit” in the header to
                    create one.
                  </p>
                ) : (
                  visits.map((v) => (
                    <div
                      key={v.id}
                      className="p-4 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] text-sm space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-[#111827]">
                          {v.fullName} ({v.householdSize} person
                          {v.householdSize > 1 ? 's' : ''})
                        </p>
                        <span className="text-xs font-semibold text-[#DC2626]">
                          {v.ministryInterest}
                        </span>
                      </div>
                      <p className="text-xs text-[#4B5563]">
                        {v.preferredSunday} · {v.email} {v.phone ? `· ${v.phone}` : ''}
                      </p>
                      {v.message && (
                        <p className="text-xs text-[#111827] pt-1">Note: {v.message}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'pledges' && (
              <div className="space-y-3">
                {pledges.length === 0 ? (
                  <p className="text-sm text-[#4B5563] py-6 text-center bg-[#FAF9F6] rounded-xl border border-[#E5E7EB]">
                    No giving pledges logged yet. Open “Partner With Us / Give” to test the ZAR
                    giving calculator.
                  </p>
                ) : (
                  pledges.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <p className="font-bold text-[#111827]">
                          {p.donorName} ·{' '}
                          <span className="font-mono-tabular text-[#1E3A8A]">
                            R{p.amountZar.toLocaleString('en-ZA')} ({p.frequency})
                          </span>
                        </p>
                        <p className="text-xs text-[#4B5563]">
                          {p.pillar} · {p.channel} · Ref:{' '}
                          <span className="font-mono-tabular">{p.referenceCode}</span>
                        </p>
                      </div>
                      <span className="text-xs font-mono-tabular text-[#4B5563]">
                        {new Date(p.createdAt).toLocaleDateString('en-ZA')}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'manage' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Add Event */}
                <form
                  onSubmit={handleCreateEvent}
                  className="p-5 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] space-y-3"
                >
                  <h4 className="font-display text-sm font-bold text-[#111827] flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-[#DC2626]" />
                    Publish New Cape Town Event
                  </h4>
                  <input
                    type="text"
                    required
                    value={evtTitle}
                    onChange={(e) => setEvtTitle(e.target.value)}
                    placeholder="Event title (e.g. Maitland Prayer Night)"
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={evtCategory}
                      onChange={(e) =>
                        setEvtCategory(e.target.value as EventItem['category'])
                      }
                      className="px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                    >
                      <option value="Community">Community</option>
                      <option value="Conference">Conference</option>
                      <option value="Youth">Youth</option>
                      <option value="Ladies">Ladies</option>
                    </select>
                    <input
                      type="text"
                      required
                      value={evtDate}
                      onChange={(e) => setEvtDate(e.target.value)}
                      placeholder="Date (e.g. Fri, 30 Jan)"
                      className="px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={evtTime}
                      onChange={(e) => setEvtTime(e.target.value)}
                      placeholder="Time (SAST)"
                      className="px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                    />
                    <input
                      type="text"
                      value={evtVenue}
                      onChange={(e) => setEvtVenue(e.target.value)}
                      placeholder="Venue"
                      className="px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={evtSummary}
                    onChange={(e) => setEvtSummary(e.target.value)}
                    placeholder="Short description"
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] cursor-pointer"
                  >
                    Publish Event
                  </button>

                  {/* Current Events Quick Delete */}
                  <div className="pt-3 border-t border-[#E5E7EB] space-y-2">
                    <p className="text-xs font-semibold text-[#4B5563]">Current Events</p>
                    {events.map((evt) => (
                      <div
                        key={evt.id}
                        className="flex items-center justify-between gap-2 text-xs bg-white px-3 py-2 rounded-lg border border-[#E5E7EB]"
                      >
                        <span className="font-medium text-[#111827] truncate">
                          {evt.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteEvent(evt.id)}
                          aria-label={`Remove ${evt.title}`}
                          className="text-[#4B5563] hover:text-red-600 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </form>

                {/* Add Sermon Broadcast */}
                <form
                  onSubmit={handleCreateBroadcast}
                  className="p-5 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] space-y-3 self-start"
                >
                  <h4 className="font-display text-sm font-bold text-[#111827] flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-[#DC2626]" />
                    Add Sermon to Media Archive ({broadcasts.length})
                  </h4>
                  <input
                    type="text"
                    required
                    value={bTitle}
                    onChange={(e) => setBTitle(e.target.value)}
                    placeholder="Sermon title"
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                  />
                  <input
                    type="text"
                    value={bSpeaker}
                    onChange={(e) => setBSpeaker(e.target.value)}
                    placeholder="Speaker name"
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                  />
                  <input
                    type="text"
                    value={bScripture}
                    onChange={(e) => setBScripture(e.target.value)}
                    placeholder="Scripture reference (e.g. Romans 12:1-2)"
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] cursor-pointer"
                  >
                    Publish Sermon to Archive
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
