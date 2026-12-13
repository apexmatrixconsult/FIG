import { useState } from 'react';
import { AdminPortalModal } from './components/AdminPortalModal';
import { EventsSection } from './components/EventsSection';
import { FooterSection } from './components/FooterSection';
import { GivingSection } from './components/GivingSection';
import { HeroSection } from './components/HeroSection';
import { MediaHubSection } from './components/MediaHubSection';
import { MinistriesSection } from './components/MinistriesSection';
import { Navbar } from './components/Navbar';
import { NewsSection } from './components/NewsSection';
import { PlanVisitModal } from './components/PlanVisitModal';
import { PrivacyModal } from './components/PrivacyModal';
import {
  BroadcastItem,
  EventItem,
  GivingPledge,
  NewsItem,
  RsvpRecord,
  VisitInquiry,
} from './types/church';
import {
  addGivingPledge,
  addRsvp,
  addVisitInquiry,
  getAdminSession,
  loadBroadcasts,
  loadEvents,
  loadNews,
  loadPledges,
  loadRsvps,
  loadVisits,
  saveBroadcasts,
  saveEvents,
  setAdminSession,
} from './utils/storage';

export default function App() {
  const [events, setEvents] = useState<EventItem[]>(() => loadEvents());
  const [broadcasts, setBroadcasts] = useState<BroadcastItem[]>(() => loadBroadcasts());
  const [newsItems] = useState<NewsItem[]>(() => loadNews());
  const [rsvps, setRsvps] = useState<RsvpRecord[]>(() => loadRsvps());
  const [visits, setVisits] = useState<VisitInquiry[]>(() => loadVisits());
  const [pledges, setPledges] = useState<GivingPledge[]>(() => loadPledges());

  const [mediaMode, setMediaMode] = useState<'live' | 'archive'>('archive');
  const [planVisitOpen, setPlanVisitOpen] = useState(false);
  const [preselectedMinistry, setPreselectedMinistry] = useState<string | undefined>(
    undefined
  );
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(() =>
    getAdminSession()
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleWatchLiveScroll = () => {
    setMediaMode('live');
    const target = document.getElementById('watch-live');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConnectMinistry = (ministryName: string) => {
    setPreselectedMinistry(ministryName);
    setPlanVisitOpen(true);
  };

  const handleSubmitRsvp = (payload: {
    eventId: string;
    eventTitle: string;
    fullName: string;
    email: string;
    phone: string;
    guests: number;
    note: string;
  }) => {
    const { rsvp, updatedEvents } = addRsvp(payload);
    setRsvps((prev) => [rsvp, ...prev]);
    setEvents(updatedEvents);
  };

  const handleSubmitVisit = (inquiry: Omit<VisitInquiry, 'id' | 'createdAt'>) => {
    const created = addVisitInquiry(inquiry);
    setVisits((prev) => [created, ...prev]);
  };

  const handleRecordPledge = (pledge: Omit<GivingPledge, 'id' | 'createdAt'>) => {
    const created = addGivingPledge(pledge);
    setPledges((prev) => [created, ...prev]);
  };

  const handleAdminLogin = (authenticated: boolean) => {
    setAdminSession(authenticated);
    setAdminAuthenticated(authenticated);
  };

  const handleAddEvent = (event: EventItem) => {
    const updated = [...events, event];
    setEvents(updated);
    saveEvents(updated);
  };

  const handleDeleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    saveEvents(updated);
  };

  const handleAddBroadcast = (broadcast: BroadcastItem) => {
    const updated = [broadcast, ...broadcasts];
    setBroadcasts(updated);
    saveBroadcasts(updated);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111827] antialiased overflow-x-hidden">
      <Navbar
        onPlanVisit={() => {
          setPreselectedMinistry(undefined);
          setPlanVisitOpen(true);
        }}
      />

      <main>
        <HeroSection onWatchLive={handleWatchLiveScroll} />

        <MediaHubSection
          broadcasts={broadcasts}
          requestedMode={mediaMode}
          onModeChange={setMediaMode}
        />

        <MinistriesSection onConnectMinistry={handleConnectMinistry} />

        <EventsSection events={events} onSubmitRsvp={handleSubmitRsvp} />

        <NewsSection newsItems={newsItems} />

        <GivingSection onRecordPledge={handleRecordPledge} />
      </main>

      <FooterSection
        onOpenPlanVisit={() => {
          setPreselectedMinistry(undefined);
          setPlanVisitOpen(true);
        }}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <PlanVisitModal
        isOpen={planVisitOpen}
        preselectedMinistry={preselectedMinistry}
        onClose={() => setPlanVisitOpen(false)}
        onSubmitVisit={handleSubmitVisit}
      />

      <AdminPortalModal
        isOpen={adminOpen}
        isAuthenticated={adminAuthenticated}
        onLogin={handleAdminLogin}
        onClose={() => setAdminOpen(false)}
        events={events}
        broadcasts={broadcasts}
        rsvps={rsvps}
        visits={visits}
        pledges={pledges}
        onAddEvent={handleAddEvent}
        onDeleteEvent={handleDeleteEvent}
        onAddBroadcast={handleAddBroadcast}
      />

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
