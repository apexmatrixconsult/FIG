import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { EventsSection } from './components/EventsSection';
import { FooterSection } from './components/FooterSection';
import { GivingSection } from './components/GivingSection';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { MediaHubSection } from './components/MediaHubSection';
import { AppPage, Navbar } from './components/Navbar';
import { NewsSection } from './components/NewsSection';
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

const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const MinistriesPage = lazy(() =>
  import('./components/MinistriesPage').then((m) => ({ default: m.MinistriesPage }))
);
const PlanVisitModal = lazy(() =>
  import('./components/PlanVisitModal').then((m) => ({ default: m.PlanVisitModal }))
);
const AdminPortalModal = lazy(() =>
  import('./components/AdminPortalModal').then((m) => ({ default: m.AdminPortalModal }))
);
const PrivacyModal = lazy(() =>
  import('./components/PrivacyModal').then((m) => ({ default: m.PrivacyModal }))
);
const GivingModal = lazy(() =>
  import('./components/GivingModal').then((m) => ({ default: m.GivingModal }))
);

function readPageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/about' || hash === '#about') return 'about';
  if (hash === '#/ministries' || hash === '#ministries') return 'ministries';
  return 'home';
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [activePage, setActivePage] = useState<AppPage>(() => readPageFromHash());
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
  const [givingModalOpen, setGivingModalOpen] = useState(false);
  const [selectedGivingPillar, setSelectedGivingPillar] = useState<
    GivingPledge['pillar']
  >('Missions & Local Outreach');

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = readPageFromHash();
      setActivePage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigatePage = (page: AppPage) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    const scrollToTarget = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState(null, '', `#${sectionId}`);
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollToTarget, 60);
      });
    } else {
      window.history.replaceState(null, '', `#${sectionId}`);
      scrollToTarget();
    }
  };

  const handleWatchLiveScroll = () => {
    setMediaMode('live');
    handleNavigateSection('watch-live');
  };

  const handleOpenImNew = () => {
    setPreselectedMinistry(undefined);
    setPlanVisitOpen(true);
  };

  const handleConnectMinistry = (ministryName: string) => {
    setPreselectedMinistry(ministryName);
    setPlanVisitOpen(true);
  };

  const handleOpenGiving = (pillar?: GivingPledge['pillar']) => {
    setSelectedGivingPillar(pillar || 'Missions & Local Outreach');
    setGivingModalOpen(true);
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
    <div className="min-h-screen bg-[#FAF9F6] text-[#111827] antialiased overflow-x-clip flex flex-col">
      {showIntro && <LoadingScreen onComplete={handleIntroComplete} />}

      <Navbar
        currentPage={activePage}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={handleNavigateSection}
        onOpenGiving={() => handleOpenGiving()}
      />

      <main className="flex-1 pt-16">
        <div key={activePage} className="animate-page-enter">
          {activePage === 'home' && (
            <>
              <HeroSection
                onWatchLive={handleWatchLiveScroll}
                onImNew={handleOpenImNew}
              />

              <MediaHubSection
                broadcasts={broadcasts}
                requestedMode={mediaMode}
                onModeChange={setMediaMode}
              />

              <EventsSection events={events} onSubmitRsvp={handleSubmitRsvp} />

              <NewsSection newsItems={newsItems} />

              <GivingSection onOpenGiving={handleOpenGiving} />
            </>
          )}

          {activePage === 'about' && (
            <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF9F6]" />}>
              <AboutPage
                onBackHome={() => handleNavigatePage('home')}
                onNavigateMinistries={() => handleNavigatePage('ministries')}
                onPlanVisit={handleOpenImNew}
              />
            </Suspense>
          )}

          {activePage === 'ministries' && (
            <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF9F6]" />}>
              <MinistriesPage
                onBackHome={() => handleNavigatePage('home')}
                onConnectMinistry={handleConnectMinistry}
                onPlanVisit={handleOpenImNew}
              />
            </Suspense>
          )}
        </div>
      </main>

      <FooterSection
        onNavigatePage={handleNavigatePage}
        onOpenPlanVisit={handleOpenImNew}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <Suspense fallback={null}>
        {planVisitOpen && (
          <PlanVisitModal
            isOpen={planVisitOpen}
            preselectedMinistry={preselectedMinistry}
            onClose={() => setPlanVisitOpen(false)}
            onSubmitVisit={handleSubmitVisit}
          />
        )}

        {adminOpen && (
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
        )}

        {privacyOpen && (
          <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
        )}

        {givingModalOpen && (
          <GivingModal
            isOpen={givingModalOpen}
            initialPillar={selectedGivingPillar}
            onClose={() => setGivingModalOpen(false)}
            onRecordPledge={handleRecordPledge}
          />
        )}
      </Suspense>
    </div>
  );
}
