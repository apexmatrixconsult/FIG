export type EventCategory = 'All' | 'Conference' | 'Youth' | 'Ladies' | 'Community';

export interface EventItem {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  dateLabel: string;
  timeSast: string;
  venue: string;
  summary: string;
  description: string;
  rsvpCount: number;
  isFeaturedConference?: boolean;
  highlightNote?: string;
}

export interface BroadcastItem {
  id: string;
  title: string;
  speaker: string;
  series: string;
  dateLabel: string;
  duration: string;
  scripture: string;
  summary: string;
  keyPoints: string[];
  isLive?: boolean;
  thumbnailUrl?: string;
  youtubeUrl?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  publishedLabel: string;
  location: string;
  summary: string;
  body: string[];
  impactStat: string;
  imageUrl?: string;
  visualTheme: 'nehemiah' | 'worship' | 'family' | 'goshen';
}

export interface MinistryInfo {
  id: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  meetingSchedule: string;
  venue: string;
  leaders: string;
  focusAreas: string[];
}

export interface RsvpRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone: string;
  guests: number;
  note: string;
  createdAt: string;
}

export interface VisitInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  preferredSunday: string;
  ministryInterest: string;
  householdSize: number;
  message: string;
  createdAt: string;
}

export interface GivingPledge {
  id: string;
  referenceCode: string;
  donorName: string;
  email: string;
  pillar: 'Missions & Local Outreach' | 'Family & Discipleship' | 'Leadership & Posterity';
  amountZar: number;
  frequency: 'Once-Off' | 'Monthly';
  channel: 'Online Card / Instant EFT' | 'SnapScan / Zapper QR' | 'Bank EFT (Standard Bank / FNB)';
  createdAt: string;
}

export interface BankAccountDetail {
  bankName: string;
  accountName: string;
  accountNumber: string;
  branchName: string;
  branchCode: string;
  swiftCode: string;
  referenceHint: string;
}
