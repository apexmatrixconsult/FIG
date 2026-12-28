import {
  BankAccountDetail,
  BroadcastItem,
  EventItem,
  GivingPledge,
  MinistryInfo,
  NewsItem,
} from '../types/church';

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_cape_town_sanctuary_1796810724005.jpg',
  kingdomWoman: '/src/assets/images/ministry_kingdom_woman_1796810727251.jpg',
  realMan: '/src/assets/images/ministry_real_man_1796810725979.jpg',
  youthFire: '/src/assets/images/ministry_youth_fire_1796810725231.jpg',
  arrowKids: '/src/assets/images/ministry_arrow_kids_1797202727602.jpg',
  watchLiveStage: '/src/assets/images/media_watch_live_stage_1796810726497.jpg',
  operationNehemiah: '/src/assets/images/news_operation_nehemiah_1796810726063.jpg',
  goshenBibleSchool: '/src/assets/images/news_goshen_bible_school_1797452036038.jpg',
};

export const BISHOP_CHAPFIKA_LIVE_URL = 'https://www.youtube.com/@austinechapfika/streams';
export const BISHOP_CHAPFIKA_THUMBNAIL = '/assets/aistudio/Youtube_thumbnail_7aab1955.png';

export const CHAMPIONS_BANNER_MANDATE = {
  title: 'Champions World Assembly',
  statement:
    "A prophetic house whose mandate is to raise champions and unlock potential within through God's Word.",
  heroSummary:
    "A prophetic house raising champions and unlocking potential through God's Word — building homes and communities in Cape Town.",
  scripture: 'Judges 6:12–14',
};

export interface VisionPoint {
  number: string;
  title: string;
  description: string;
  scriptures: string;
}

export const VISION_POINTS: VisionPoint[] = [
  {
    number: '01',
    title: 'Prophetic Direction, Deliverance & Healing',
    description:
      'To become a centre of prophetic direction, deliverance, and healing — and above all, the salvation of souls.',
    scriptures: 'Amos 3:7 · Luke 10:19 · Mark 6:13 · Acts 19:11',
  },
  {
    number: '02',
    title: 'Raising Victorious Champions',
    description:
      'To raise champions — victorious Christians who are extraordinary through empowering, training, mentoring, and imparting.',
    scriptures: 'Judges 6:12–14 · 2 Kings 2:12–14',
  },
  {
    number: '03',
    title: 'Regional & Global Church Planting',
    description:
      'To plant and establish churches across the Cape Provinces of South Africa, Australia, and the Oceania/Pacific Islands.',
    scriptures: 'Mark 16:15–17 · Matthew 28:19–20',
  },
  {
    number: '04',
    title: 'Marketplace & Kingdom Finance',
    description:
      "To raise champion business people who do business in deep waters and serve as a financial powerhouse supporting God's work.",
    scriptures: 'Luke 5:4 · Exodus 36:2–7',
  },
  {
    number: '05',
    title: 'Unconditional Love & Compassion',
    description:
      'To demonstrate unconditional love amongst people — supporting widows, orphans, and the less privileged in our communities.',
    scriptures: '1 Corinthians 13 · James 1:27',
  },
  {
    number: '06',
    title: 'Uncommon Excellence',
    description:
      'To be a church of uncommon excellence in worship, stewardship, leadership, and community service.',
    scriptures: 'Daniel 6:3 · 2 Corinthians 8:7 · Proverbs 22:29',
  },
];

export const GIVING_PILLARS: {
  title: GivingPledge['pillar'];
  summary: string;
}[] = [
  {
    title: 'Missions & Local Outreach',
    summary:
      'Powering Operation Nehemiah food hampers, Cape Flats care drives, and local evangelism teams across Greater Cape Town.',
  },
  {
    title: 'Family & Discipleship',
    summary:
      'Sustaining weekly Sunday worship in Maitland, Arrow Kids curricula, Kingdom Woman & Real Man mentorship, and marriage care.',
  },
  {
    title: 'Leadership & Posterity',
    summary:
      'Investing in Youth Fire campus outreach at UCT, CPUT & UWC, Worship Culture training cohorts, and Southern Africa leadership development.',
  },
];

export const IMPACT_METRICS = [
  { value: '7', label: 'Global Regions' },
  { value: '16+', label: 'Nations Reached' },
  { value: '400+', label: 'Church Communities' },
  { value: 'Cape Town', label: 'Western Cape Hub (Maitland / Woodstock)' },
];

export const INITIAL_MINISTRIES: MinistryInfo[] = [
  {
    id: 'kingdom-woman',
    name: 'Kingdom Woman',
    tagline: 'Faith · Leadership · Family · Purpose',
    description:
      'Equipping women across Cape Town to grow in faith, leadership, family, and purpose.',
    imageUrl: GENERATED_IMAGES.kingdomWoman,
    meetingSchedule: 'First Saturday of every month · 09:00 SAST',
    venue: 'Maitland Sanctuary & Bellville Fellowship Rooms',
    leaders: 'Pastor Grace Moyo & Sister Nomvula Dlamini',
    focusAreas: [
      'Biblical womanhood, intercession & spiritual maturity',
      'Mentorship for young professionals, mothers & entrepreneurs',
      'Western Cape community care & family support circles',
    ],
  },
  {
    id: 'real-man',
    name: 'Real Man',
    tagline: 'Integrity · Wisdom · Courage · Service',
    description:
      'Discipling men to lead their homes, workplaces, and communities with integrity, wisdom, courage, and service.',
    imageUrl: GENERATED_IMAGES.realMan,
    meetingSchedule: 'Every second Saturday · 07:30 SAST',
    venue: '13 8th Avenue, Maitland, Cape Town',
    leaders: 'Elder Tendai Chigwida & Brother David Petersen',
    focusAreas: [
      'Fatherhood, covenant marriage & household leadership',
      'Workplace ethics, stewardship & marketplace mentorship',
      'Men’s accountability cohorts across Southern Suburbs & Northern Suburbs',
    ],
  },
  {
    id: 'youth-fire',
    name: 'Youth Fire',
    tagline: 'Campus · Culture · Worship · Discipleship',
    description:
      'A dynamic movement for young people and students (UCT, CPUT, UWC & young professionals) to encounter God and shape culture.',
    imageUrl: GENERATED_IMAGES.youthFire,
    meetingSchedule: 'Fridays · 18:30 SAST & Monthly Saturday Rallies',
    venue: 'Woodstock Assembly Hall & UCT/CPUT/UWC Campus Hubs',
    leaders: 'Pastor Tariro Ndlovu & Youth Coordinator Caleb Jacobs',
    focusAreas: [
      'Campus fellowships at UCT, CPUT, and UWC',
      'Creative worship, media arts & apologetics dialogues',
      'Career readiness, leadership training & city outreach',
    ],
  },
  {
    id: 'arrow-kids',
    name: 'Arrow Kids',
    tagline: 'Ages 3–12 · Bible Stories · Worship · Creativity',
    description:
      'Nurturing children in Cape Town with joyful Bible discovery, age-tailored discipleship, and safe Sunday classrooms.',
    imageUrl: GENERATED_IMAGES.arrowKids,
    meetingSchedule: 'Every Sunday · 09:30 SAST (Safe Check-In from 09:00)',
    venue: 'Maitland Sanctuary — Arrow Kids Classrooms',
    leaders: 'Sister Chiedza Banda & Deaconess Lauren Abrahams',
    focusAreas: [
      'Early Foundations (Ages 3–5): tactile storytelling, worship songs & play',
      'Junior Explorers (Ages 6–9): interactive Scripture lessons & creative crafts',
      'Pre-Teens (Ages 10–12): character building, prayer & mentoring for high school',
    ],
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-sunday-celebration',
    title: 'Sunday Celebration Service',
    category: 'Community',
    dateLabel: 'Every Sunday',
    timeSast: '09:30 SAST',
    venue: '13 8th Ave, Maitland, Cape Town',
    summary:
      'Our weekly family gathering of exuberant worship, practical Bible teaching, and Arrow Kids ministry.',
    description:
      'Join our whole Cape Town assembly every Sunday morning in Maitland for Spirit-led worship, Christ-centred preaching, and warm fellowship. Dedicated Arrow Kids classes run concurrently for ages 3–12, with safe check-in from 09:00 SAST.',
    rsvpCount: 84,
    highlightNote: 'Weekly Family Assembly · Arrow Kids Included',
  },
  {
    id: 'evt-youth-fire-rally',
    title: 'Youth Fire Cape Town Rally',
    category: 'Youth',
    dateLabel: 'Saturday, 19 Dec',
    timeSast: '18:00 SAST',
    venue: 'Woodstock Assembly Hall, Cape Town',
    summary:
      'An evening of passionate worship, campus testimonies, and bold vision for students and young professionals.',
    description:
      'Students from UCT, CPUT, UWC, and young professionals across the Mother City gather in Woodstock for a high-energy night of live Worship Culture, panel Q&A on faith in the workplace, and fellowship.',
    rsvpCount: 62,
    highlightNote: 'Free Campus Shuttles from Rondebosch & Bellville',
  },
  {
    id: 'evt-kingdom-woman-breakfast',
    title: 'Kingdom Woman Western Cape Breakfast',
    category: 'Ladies',
    dateLabel: 'Saturday, 16 Jan',
    timeSast: '09:00 SAST',
    venue: 'Bellville Conference Venue, Cape Town',
    summary:
      'Intergenerational fellowship, prayer, and leadership teaching over a curated morning breakfast.',
    description:
      'Women from across Maitland, Woodstock, the Cape Flats, and Northern Suburbs gather to pray for our families, share stories of faithfulness, and be equipped in spiritual and marketplace leadership.',
    rsvpCount: 49,
    highlightNote: 'Light Breakfast & Mentorship Tables',
  },
  {
    id: 'evt-regional-conference',
    title: 'FIG Southern Africa Regional Conference',
    category: 'Conference',
    dateLabel: '26 – 28 March',
    timeSast: '18:00 SAST',
    venue: 'Maitland Sanctuary & Regional Hub, Cape Town',
    summary:
      'Multi-day gathering for worship, teaching, leadership, and fellowship across Southern African assemblies.',
    description:
      'Delegates, pastors, and families from across the Western Cape and Southern Africa unite in Cape Town for three days of apostolic teaching, leadership workshops, evening revival worship, and commissioning.',
    rsvpCount: 156,
    isFeaturedConference: true,
    highlightNote: '3-Day Regional Assembly · Leadership & Evening Sessions',
  },
];

export const INITIAL_BROADCASTS: BroadcastItem[] = [
  {
    id: 'bcast-1',
    title: 'Building Posterity: Foundations That Outlast Generations',
    speaker: 'Bishop Chapfika',
    series: 'Faith, Family & Posterity',
    dateLabel: 'Latest Sunday Service',
    duration: '54:18',
    scripture: 'Psalm 78:4–7 · Matthew 7:24–25',
    summary:
      'How households in Cape Town become sanctuaries of prayer, stewardship, and multigenerational mission in a fast-changing city.',
    keyPoints: [
      'Why faith must move from Sunday attendance to daily household discipleship.',
      'Training young believers before releasing them into marketplace & campus leadership.',
      'Practical rhythms for family prayer, hospitality, and community service in Maitland.',
    ],
    isLive: false,
    thumbnailUrl: BISHOP_CHAPFIKA_THUMBNAIL,
    youtubeUrl: BISHOP_CHAPFIKA_LIVE_URL,
  },
  {
    id: 'bcast-2',
    title: 'Bring Them In, Train Them, Release Them',
    speaker: 'Bishop Blessing Chiza (Guest Regional Teaching)',
    series: 'The FIG Mandate',
    dateLabel: 'Regional Leadership Evening',
    duration: '48:42',
    scripture: 'Ephesians 4:11–13 · 2 Timothy 2:2',
    summary:
      'Unpacking the three-fold DNA of Faith in God Ministries International across 7 global regions and our growing Western Cape hub.',
    keyPoints: [
      'Evangelism with warmth: welcoming neighbours in the Mother City without barriers.',
      'Structured discipleship pathways from new believer to ministry servant.',
      'Releasing resilient leaders into Cape Town schools, businesses, and civic life.',
    ],
    isLive: false,
    thumbnailUrl: GENERATED_IMAGES.hero,
  },
  {
    id: 'bcast-3',
    title: 'Worship Culture Live Session: Songs from the Mother City',
    speaker: 'FIG Cape Town Worship Team',
    series: 'Worship Culture Cohort',
    dateLabel: 'Midweek Prayer & Worship',
    duration: '36:10',
    scripture: 'Psalm 96:1–9 · John 4:23–24',
    summary:
      'An acoustic and choral live worship recording captured at our 8th Avenue sanctuary in Maitland.',
    keyPoints: [
      'Full 4-song congregational worship set recorded live in Maitland.',
      'Spontaneous scripture prayers for Cape Town families and campuses.',
      'Includes rehearsal chord charts & vocal harmony guidance for cohort trainees.',
    ],
    isLive: false,
    thumbnailUrl: GENERATED_IMAGES.youthFire,
  },
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-operation-nehemiah',
    title: 'Operation Nehemiah Cape Town',
    category: 'Community Impact',
    publishedLabel: 'December 2026',
    location: 'Cape Flats & Maitland',
    summary:
      'Expanding local community building, feeding schemes, and care initiatives across the Cape Flats and Maitland.',
    impactStat: '420+ Monthly Family Hampers',
    imageUrl: GENERATED_IMAGES.operationNehemiah,
    visualTheme: 'nehemiah',
    body: [
      'Through Operation Nehemiah Cape Town, volunteers from our Maitland and Woodstock assemblies partner with local schools, social workers, and neighbourhood leaders to deliver dignified, consistent care across the Cape Flats.',
      'Every second Saturday, teams assemble non-perishable grocery parcels, winter care packs, and school stationery kits—paired with warm hospitality and prayer support for families navigating economic pressure.',
      'This quarter, Operation Nehemiah is expanding its Maitland Community Pantry and adding a youth skills-mentorship Saturday clinic to connect job-seekers with mentors inside our congregation.',
    ],
  },
  {
    id: 'news-worship-cohort',
    title: 'Worship Culture Cohort',
    category: 'Ministry Training',
    publishedLabel: 'November 2026',
    location: 'Maitland Sanctuary',
    summary:
      'New vocal and instrumental training intake open for Cape Town worship teams, sound engineers, and songwriters.',
    impactStat: '12-Week Practical Mentorship',
    visualTheme: 'worship',
    body: [
      'FIG Worship Culture in Cape Town is opening applications for the upcoming 12-week Worship Culture Cohort hosted on Thursday evenings at 13 8th Avenue, Maitland.',
      'Designed for vocalists, acoustic and rhythm instrumentalists, audio technicians, and projection leads, the cohort pairs technical musicianship labs with biblical theology of worship.',
      'Graduates join the active Sunday Celebration and Youth Fire rotation, serving congregations across Maitland, Woodstock, and regional Cape Town gatherings.',
    ],
  },
  {
    id: 'news-family-intensive',
    title: 'Family Institution Intensive',
    category: 'Family & Discipleship',
    publishedLabel: 'November 2026',
    location: 'Woodstock & Bellville',
    summary:
      'Hosting a marriage, parenting, and strong-homes weekend seminar in Cape Town for couples and parents.',
    impactStat: 'Weekend Seminar · Open Registration',
    visualTheme: 'family',
    body: [
      'Healthy churches grow out of resilient homes. The Family Institution Intensive brings together experienced pastoral couples, family counsellors, and Christian educators for two focused days of teaching and table dialogue.',
      'Sessions cover communication and covenant stewardship in marriage, raising grounded children and teens in a digital world, and healing generational patterns through grace.',
      'Childcare via Arrow Kids is provided on-site so both parents can engage fully without distraction.',
    ],
  },
  {
    id: 'news-goshen-bible-school-2027',
    title: 'Goshen Bible School 2027 Enrolments Open',
    category: 'Bible School',
    publishedLabel: 'December 2026',
    location: 'Cape Town & Online Regional Hub',
    summary:
      'Applications are now open for the 2027 Goshen Bible School academic intake for aspiring ministers, leaders, and disciples.',
    impactStat: '2027 Intake · Applications Open',
    imageUrl: GENERATED_IMAGES.goshenBibleSchool,
    visualTheme: 'goshen',
    body: [
      'Goshen Bible School is now welcoming 2027 enrolments for believers across Cape Town, Southern Africa, and partner regional assemblies seeking deep, structured grounding in Scripture and practical ministry.',
      'The 2027 programme offers foundational and leadership tracks covering Old and New Testament survey, Christian doctrine, pastoral care, homiletics, and marketplace discipleship—taught through evening classes in Maitland alongside interactive regional online cohorts.',
      'Prospective students for the February 2027 orientation can register their interest via the welcome desk in Maitland or through Plan Your Visit to receive syllabus dates and fee schedules.',
    ],
  },
];

export const BANK_ACCOUNTS: BankAccountDetail[] = [
  {
    bankName: 'Standard Bank South Africa',
    accountName: 'Faith in God Ministries International — Cape Town',
    accountNumber: '071 482 9104',
    branchName: 'Thibault Square / Cape Town Central',
    branchCode: '020909',
    swiftCode: 'SBZAZAJJ',
    referenceHint: 'Use generated FIGCPT reference or your Surname + Fund',
  },
  {
    bankName: 'First National Bank (FNB)',
    accountName: 'FIG Ministries Cape Town Branch',
    accountNumber: '6284 9103 442',
    branchName: 'Century City / Maitland Hub',
    branchCode: '250655',
    swiftCode: 'FIRNZAJJ',
    referenceHint: 'Use generated FIGCPT reference (e.g. FIGCPT-MISSIONS)',
  },
];
