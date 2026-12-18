import {
  INITIAL_BROADCASTS,
  INITIAL_EVENTS,
  INITIAL_NEWS,
} from '../data/initialData';
import {
  BroadcastItem,
  EventItem,
  GivingPledge,
  NewsItem,
  RsvpRecord,
  VisitInquiry,
} from '../types/church';

const STORAGE_KEYS = {
  events: 'fig_cpt_events_v1',
  broadcasts: 'fig_cpt_broadcasts_v1',
  news: 'fig_cpt_news_v1',
  rsvps: 'fig_cpt_rsvps_v1',
  visits: 'fig_cpt_visits_v1',
  pledges: 'fig_cpt_pledges_v1',
  adminSession: 'fig_cpt_admin_session_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadEvents(): EventItem[] {
  return readStorage<EventItem[]>(STORAGE_KEYS.events, INITIAL_EVENTS);
}

export function saveEvents(events: EventItem[]): void {
  writeStorage(STORAGE_KEYS.events, events);
}

export function loadBroadcasts(): BroadcastItem[] {
  const stored = readStorage<BroadcastItem[]>(STORAGE_KEYS.broadcasts, INITIAL_BROADCASTS);
  const seedById = new Map(INITIAL_BROADCASTS.map((b) => [b.id, b]));
  let changed = false;
  const synced = stored.map((item) => {
    const seed = seedById.get(item.id);
    if (
      seed &&
      (item.speaker !== seed.speaker ||
        item.thumbnailUrl !== seed.thumbnailUrl ||
        item.youtubeUrl !== seed.youtubeUrl)
    ) {
      changed = true;
      return {
        ...item,
        speaker: seed.speaker,
        thumbnailUrl: seed.thumbnailUrl,
        youtubeUrl: seed.youtubeUrl,
      };
    }
    return item;
  });
  if (changed) {
    writeStorage(STORAGE_KEYS.broadcasts, synced);
  }
  return synced;
}

export function saveBroadcasts(broadcasts: BroadcastItem[]): void {
  writeStorage(STORAGE_KEYS.broadcasts, broadcasts);
}

export function loadNews(): NewsItem[] {
  const stored = readStorage<NewsItem[]>(STORAGE_KEYS.news, INITIAL_NEWS);
  const existingIds = new Set(stored.map((item) => item.id));
  const missingSeedItems = INITIAL_NEWS.filter((item) => !existingIds.has(item.id));
  if (missingSeedItems.length > 0) {
    const merged = [...stored, ...missingSeedItems];
    writeStorage(STORAGE_KEYS.news, merged);
    return merged;
  }
  return stored;
}

export function saveNews(news: NewsItem[]): void {
  writeStorage(STORAGE_KEYS.news, news);
}

export function loadRsvps(): RsvpRecord[] {
  return readStorage<RsvpRecord[]>(STORAGE_KEYS.rsvps, []);
}

export function addRsvp(record: Omit<RsvpRecord, 'id' | 'createdAt'>): {
  rsvp: RsvpRecord;
  updatedEvents: EventItem[];
} {
  const existing = loadRsvps();
  const rsvp: RsvpRecord = {
    ...record,
    id: `rsvp-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.rsvps, [rsvp, ...existing]);

  const events = loadEvents();
  const updatedEvents = events.map((evt) =>
    evt.id === record.eventId
      ? { ...evt, rsvpCount: evt.rsvpCount + record.guests }
      : evt
  );
  saveEvents(updatedEvents);

  return { rsvp, updatedEvents };
}

export function loadVisits(): VisitInquiry[] {
  return readStorage<VisitInquiry[]>(STORAGE_KEYS.visits, []);
}

export function addVisitInquiry(
  inquiry: Omit<VisitInquiry, 'id' | 'createdAt'>
): VisitInquiry {
  const existing = loadVisits();
  const created: VisitInquiry = {
    ...inquiry,
    id: `visit-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.visits, [created, ...existing]);
  return created;
}

export function loadPledges(): GivingPledge[] {
  return readStorage<GivingPledge[]>(STORAGE_KEYS.pledges, []);
}

export function addGivingPledge(
  pledge: Omit<GivingPledge, 'id' | 'createdAt'>
): GivingPledge {
  const existing = loadPledges();
  const created: GivingPledge = {
    ...pledge,
    id: `pledge-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.pledges, [created, ...existing]);
  return created;
}

export function getAdminSession(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.adminSession) === 'active';
  } catch {
    return false;
  }
}

export function setAdminSession(active: boolean): void {
  try {
    if (active) {
      window.localStorage.setItem(STORAGE_KEYS.adminSession, 'active');
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.adminSession);
    }
  } catch {
    // Ignore storage error
  }
}
