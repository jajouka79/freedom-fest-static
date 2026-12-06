export const LOGO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCvqVu71m5UT8EBVtP-JBlKDgRGxcPznlObPUx76evjAc2p7qe9MfKRwJsqGExO7K3didJEt7DToyBWomj_49-bbcNjo5eNNOiTFB29e_V8FUyr_cmGQyi9Yh1B85vwylpPd-bi0CT7_qf77MU_CpCJj1JCsDyB6w4KNqz8OsMUfBid4x4q0pWvwOCQ9a_enblRtY0i7zulF8Cj5PprO2OquiDXtdDxtTAFbm2iPGX0jIeees2vu4V7';

export interface Pillar {
  number: string;
  title: string;
  description: string;
  venueLabel: string;
  statusLabel: string;
  statusColorClass: string;
  badgeStyle: 'red' | 'white' | 'deep';
  flagPlacement: 'corner' | 'top';
  hoverBorder: 'red' | 'white';
}

export const PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'SOVEREIGNTY OF SPEECH',
    description:
      'Unfiltered, unmoderated political and health dialogue challenging orthodoxies. No shadow-bans, no algorithmic censorship, and zero apologies.',
    venueLabel: 'MAIN STAGE // KEYNOTE',
    statusLabel: 'UNRESTRICTED',
    statusColorClass: 'text-brand-crimsonBright',
    badgeStyle: 'red',
    flagPlacement: 'corner',
    hoverBorder: 'red',
  },
  {
    number: '02',
    title: 'RADICAL SOUND & RIFFS',
    description:
      'Raw British rock, punk, and underground beats that refuse to bow to censorship. High-decibel rebellion engineered without corporate record label sanitization.',
    venueLabel: 'MAIN STAGE // LIVE',
    statusLabel: '120dB LIVE',
    statusColorClass: 'text-white',
    badgeStyle: 'white',
    flagPlacement: 'top',
    hoverBorder: 'white',
  },
  {
    number: '03',
    title: 'COUNTER-CULTURE COMEDY',
    description:
      'Sharp, fearless British satire that cuts straight through institutional nonsense. Comedians who refuse safe spaces and unleash uncompromising wit.',
    venueLabel: 'MAIN STAGE // LATE SET',
    statusLabel: 'NO SAFE ZONES',
    statusColorClass: 'text-brand-crimsonBright',
    badgeStyle: 'red',
    flagPlacement: 'corner',
    hoverBorder: 'red',
  },
  {
    number: '04',
    title: 'BRITISH INDEPENDENCE',
    description:
      'Celebrating the resilience, grit, and autonomous spirit of the British Isles. Supporting independent UK farms, uncensored presses, and sovereign communities.',
    venueLabel: 'MARKET: SOVEREIGN GUILD',
    statusLabel: 'AUTONOMOUS',
    statusColorClass: 'text-emerald-400',
    badgeStyle: 'deep',
    flagPlacement: 'top',
    hoverBorder: 'red',
  },
];

export interface HeadlinerCard {
  id: string;
  title: string;
  imageAlt: string;
  imageUrl: string;
  description: string;
  stageTag: string;
  roleTag: string;
  tagOrder: 'red-first' | 'white-first';
  shadowAccent: 'red' | 'royal';
  timeLabel: string;
  statusLabel: string;
  statusHighlight: boolean;
  category: 'Music' | 'Keynote & Debate' | 'Comedy';
  day: 'Friday' | 'Saturday' | 'Sunday';
}

export const HEADLINERS: HeadlinerCard[] = [
  {
    id: 'anarchist-orchestra',
    title: 'THE ANARCHIST ORCHESTRA',
    imageAlt: 'The Sovereign Horde Band',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB5b0Im8Q2Juz3e_H-tXUMTZ4WMLTERzvi6fLGMkyaXsFa75aaQho-qSoXgtOh4OBMaXg_DcxENfcOy39i-tWNTEnTfmp5TzM8jXqWaEZ-_-Rx-ZPd4iUZkc6TPgL1UmAyMZT3T3png5qDfL5vBsSZ1lonYTU1gtALMmZBwwbFhRGNl2mzEH5cDhhIjhLy6OR0DOD9E3peiLPZgXNrqXUq08lxym1bbYHCKE1MaGRw',
    description:
      'Industrial anti-establishment rock and explosive guitar defiance rejecting the nanny-state narrative.',
    stageTag: 'MAIN STAGE',
    roleTag: 'FRIDAY HEADLINER',
    tagOrder: 'red-first',
    shadowAccent: 'red',
    timeLabel: 'SET: 21:30 BST',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Music',
    day: 'Friday',
  },
  {
    id: 'dissident-voices',
    title: 'DISSIDENT VOICES PANEL',
    imageAlt: 'Dissident Voices Keynote',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATtxS7zM7SxGVRVT4AQa-jm9_Ms2cvimLzsnxEFWbXftkAcHwziGpX-ic_GZ-fJA9OjyypvAP5-dGJcvpa7loT1MUWSQGa6wKcg9jy2TLpXjDq0eP9_-F4MzJdVUq73wORd5Ej1pbmS0Z4ArCfnkRQh41EL0R2roQ_LRV27ZZb2dFpkT838xeFeYm6YX8SFhcbMrAHXT8LeMhPFxOGg-XCeLEuFh9aSwPRO1rxBmE',
    description:
      'Featuring frontline journalists and medical freedom advocates dissecting algorithmic propaganda.',
    stageTag: 'MAIN STAGE',
    roleTag: 'KEYNOTE DEBATER',
    tagOrder: 'white-first',
    shadowAccent: 'royal',
    timeLabel: 'SESSION: 15:00 BST',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Keynote & Debate',
    day: 'Saturday',
  },
  {
    id: 'sovereign-sound-system',
    title: 'SOVEREIGN SOUND SYSTEM',
    imageAlt: 'Sovereign Sound System Performance',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFufKT2dLGQD7IC7G0jsZRcOG605J7u2e5rNOia6-TuoZctsEKmtH_fR6Tn2-ssfEzvxYzzFsOG-yCkDt2FOejUDKhFkwjQwqt1omNNIQEQdoTQrF_YJrDuAl9CR1XvK6MeuW7G3AOZssb-hez2MhBHncvPAyuuCGBbZoII6YSvMg2N41sJanC8QA3ApMRWjsJVSzXCFWnevIVisnzVGyEYTOKrkVNzcf71My_vyxmawL11U1POsNqGKhiYLoReT9ixQwC0wr2i0Y',
    description:
      'Bass-heavy analog sounds, synth riot anthems, and underground poetry engineered for the awakened mind.',
    stageTag: 'MAIN STAGE',
    roleTag: 'MIDNIGHT VIGIL',
    tagOrder: 'red-first',
    shadowAccent: 'red',
    timeLabel: 'SET: 23:45 BST',
    statusLabel: 'TBA / REVEALING SOON',
    statusHighlight: false,
    category: 'Music',
    day: 'Saturday',
  },
];

export interface BookedSpeaker {
  id: string;
  number: string;
  name: string;
  alias?: string;
  stage: 'MAIN STAGE';
  day: 'FRI 12 JUL' | 'SAT 13 JUL' | 'SUN 14 JUL';
  time: string;
  focus: string;
  status: 'BOOKED';
}

export const BOOKED_SPEAKERS: BookedSpeaker[] = [
  {
    id: 'andrew-bridgen',
    number: '01',
    name: 'Andrew Bridgen',
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '14:00 BST',
    focus: 'Parliamentary sovereignty, medical freedom accountability, and institutional challenge.',
    status: 'BOOKED',
  },
  {
    id: 'john-olooney',
    number: '02',
    name: "John O'Looney",
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '16:15 BST',
    focus: 'Frontline testimony, public inquiry scrutiny, and community resilience.',
    status: 'BOOKED',
  },
  {
    id: 'catherine-blaicklock',
    number: '03',
    name: 'Catherine Blaicklock',
    stage: 'MAIN STAGE',
    day: 'SUN 14 JUL',
    time: '13:30 BST',
    focus: 'Constitutional liberty, British political independence, and free-speech defence.',
    status: 'BOOKED',
  },
  {
    id: 'graham-moore',
    number: '04',
    name: 'Graham Moore',
    alias: 'A.K.A Daddy Dragon',
    stage: 'MAIN STAGE',
    day: 'FRI 12 JUL',
    time: '18:30 BST',
    focus: 'English constitution, common law rights, and grassroots civic mobilisation.',
    status: 'BOOKED',
  },
];

export interface RosterEntry {
  id: string;
  name: string;
  stage: 'MAIN STAGE';
  day: 'FRI 12 JUL' | 'SAT 13 JUL' | 'SUN 14 JUL';
  time: string;
  discipline: 'Music' | 'Keynote & Debate' | 'Comedy' | 'Workshop';
  summary: string;
  status: 'CONFIRMED' | 'BOOKED' | 'DISCLOSED' | 'ENCRYPTED GUEST';
}

export const FULL_ROSTER: RosterEntry[] = [
  {
    id: 's4',
    name: 'GRAHAM MOORE (A.K.A DADDY DRAGON)',
    stage: 'MAIN STAGE',
    day: 'FRI 12 JUL',
    time: '18:30 BST',
    discipline: 'Keynote & Debate',
    summary: 'English constitution, common law rights, and grassroots civic mobilisation.',
    status: 'BOOKED',
  },
  {
    id: 'r4',
    name: 'ALBION RIOT BRIGADE',
    stage: 'MAIN STAGE',
    day: 'FRI 12 JUL',
    time: '19:45 BST',
    discipline: 'Music',
    summary: 'Raw East Midlands street-punk quartet bringing relentless acoustic voltage.',
    status: 'CONFIRMED',
  },
  {
    id: 'r1',
    name: 'THE ANARCHIST ORCHESTRA',
    stage: 'MAIN STAGE',
    day: 'FRI 12 JUL',
    time: '21:30 BST',
    discipline: 'Music',
    summary: 'Industrial anti-establishment rock and explosive guitar defiance.',
    status: 'CONFIRMED',
  },
  {
    id: 'r6',
    name: 'MIDLANDS SATIRE SYNDICATE',
    stage: 'MAIN STAGE',
    day: 'FRI 12 JUL',
    time: '22:45 BST',
    discipline: 'Comedy',
    summary: 'Late-night unscripted political roast with zero safe zones.',
    status: 'CONFIRMED',
  },
  {
    id: 'r5',
    name: 'COMMON LAW & DIGITAL CASH',
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '12:30 BST',
    discipline: 'Keynote & Debate',
    summary: 'Barristers and cryptography builders on parallel monetary sovereignty.',
    status: 'CONFIRMED',
  },
  {
    id: 's1',
    name: 'ANDREW BRIDGEN',
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '14:00 BST',
    discipline: 'Keynote & Debate',
    summary: 'Parliamentary sovereignty, medical freedom accountability, and institutional challenge.',
    status: 'BOOKED',
  },
  {
    id: 'r2',
    name: 'DISSIDENT VOICES PANEL',
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '15:00 BST',
    discipline: 'Keynote & Debate',
    summary: 'Frontline journalists and medical freedom advocates dissecting censorship.',
    status: 'CONFIRMED',
  },
  {
    id: 's2',
    name: "JOHN O'LOONEY",
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '16:15 BST',
    discipline: 'Keynote & Debate',
    summary: 'Frontline testimony, public inquiry scrutiny, and community resilience.',
    status: 'BOOKED',
  },
  {
    id: 'r9',
    name: 'CLASSIFIED HEADLINER [UNIT 09]',
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '22:00 BST',
    discipline: 'Music',
    summary: 'Identity disclosed via Signal Dispatch at T-48H prior to gates opening.',
    status: 'ENCRYPTED GUEST',
  },
  {
    id: 'r3',
    name: 'SOVEREIGN SOUND SYSTEM',
    stage: 'MAIN STAGE',
    day: 'SAT 13 JUL',
    time: '23:45 BST',
    discipline: 'Music',
    summary: 'Bass-heavy analog sounds, synth riot anthems, and midnight poetry.',
    status: 'DISCLOSED',
  },
  {
    id: 'r8',
    name: 'OFF-GRID HOMESTEAD GUILD',
    stage: 'MAIN STAGE',
    day: 'SUN 14 JUL',
    time: '11:00 BST',
    discipline: 'Workshop',
    summary: 'Independent British soil farming, borehole systems, and local food co-ops.',
    status: 'CONFIRMED',
  },
  {
    id: 's3',
    name: 'CATHERINE BLAICKLOCK',
    stage: 'MAIN STAGE',
    day: 'SUN 14 JUL',
    time: '13:30 BST',
    discipline: 'Keynote & Debate',
    summary: 'Constitutional liberty, British political independence, and free-speech defence.',
    status: 'BOOKED',
  },
  {
    id: 'r7',
    name: 'THE HERITAGE ACOUSTIC CHOIR',
    stage: 'MAIN STAGE',
    day: 'SUN 14 JUL',
    time: '17:00 BST',
    discipline: 'Music',
    summary: 'Folk resistance ballads, brass accompaniment, and anthemic closing harmonies.',
    status: 'CONFIRMED',
  },
];

export interface LogisticsCardItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  accent: 'red' | 'white';
}

export const LOGISTICS_CARDS: LogisticsCardItem[] = [
  {
    id: 'coord',
    icon: 'lock_clock',
    title: 'COORDINATE RELEASE',
    description:
      'Physical what3words coordinates, entrance gates, and QR rendezvous passes dispatched to ticket holders 48 hours prior.',
    accent: 'red',
  },
  {
    id: 'camping',
    icon: 'camping',
    title: 'FREE PATRIOT CAMPING',
    description:
      'Every weekend ticket includes pitch access in the orchard meadows, solar hot showers, and pure borehole natural water.',
    accent: 'white',
  },
  {
    id: 'defence',
    icon: 'shield',
    title: 'COMMON LAW DEFENCE',
    description:
      'Legally guaranteed private assembly on private land. Onsite legal observer barristers uphold historic British liberty rights.',
    accent: 'red',
  },
  {
    id: 'trade',
    icon: 'currency_pound',
    title: 'SOVEREIGN TRADE',
    description:
      'Complete support for physical cash, silver Britannia coins, and peer-to-peer lightning Bitcoin across all food and book stalls.',
    accent: 'white',
  },
];

export interface TicketTier {
  id: 'day-rebel' | 'weekend-dissident' | 'vip-sovereign';
  tierLabel: string;
  name: string;
  price: number;
  featured: boolean;
  badgeText?: string;
  ctaLabel: string;
  features: { label: string; included: boolean }[];
}

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'day-rebel',
    tierLabel: 'TIER 01 // SINGLE ASSAULT',
    name: 'DAY REBEL PASS',
    price: 79,
    featured: false,
    ctaLabel: 'ENLIST DAY REBEL',
    features: [
      { label: 'Single Day Access (Friday, Saturday or Sunday)', included: true },
      { label: 'Full Main Stage & Grounds Access', included: true },
      { label: 'Sovereign Guild Artisanal Market Entry', included: true },
      { label: 'Camping & Overnight Stargazing Grounds', included: false },
    ],
  },
  {
    id: 'weekend-dissident',
    tierLabel: 'TIER 02 // FULL MOBILISATION',
    name: 'WEEKEND DISSIDENT',
    price: 189,
    featured: true,
    badgeText: 'MOST POPULAR CITIZEN CHOICE',
    ctaLabel: 'ENLIST NOW // TIER 02',
    features: [
      { label: 'Full 3-Day Grounds & Main Stage Access', included: true },
      { label: 'Meadow Tent Pitching & Solar Showers Included', included: true },
      { label: 'Access to Closed-Door Policy Roundtables', included: true },
      { label: 'Official Commemorative Manifesto Hardcopy', included: true },
    ],
  },
  {
    id: 'vip-sovereign',
    tierLabel: 'TIER 03 // PATRON SOCIETY',
    name: 'VIP SOVEREIGN PASS',
    price: 395,
    featured: false,
    ctaLabel: 'ENLIST PATRON TIER',
    features: [
      { label: 'All Weekend Grounds & VIP Green Room Lounge', included: true },
      { label: 'Private Dinner with Keynote Speakers & Artists', included: true },
      { label: 'Pre-Pitched Luxury Bell Tent Accommodation', included: true },
      { label: 'Lifetime Archives of all Audio & Video Recordings', included: true },
    ],
  },
];

export interface ProtocolDocument {
  id: 'charter' | 'privacy' | 'media' | 'signal';
  kicker: string;
  title: string;
  sections: { heading: string; body: string }[];
}

export const PROTOCOL_DOCUMENTS: Record<ProtocolDocument['id'], ProtocolDocument> = {
  charter: {
    id: 'charter',
    kicker: 'COMMON LAW ASSEMBLY // LEICESTERSHIRE',
    title: 'COMMON LAW CHARTER',
    sections: [
      {
        heading: '01. Private Land & Peaceful Assembly',
        body: 'Freedom Fest 2024 operates exclusively on private historic agricultural grounds in Leicestershire by express invitation and entry pass contract. All attendees agree to uphold peaceful, respectful discourse and zero property damage.',
      },
      {
        heading: '02. Uncensored Expression Guarantee',
        body: 'Speakers, comedians, and musicians perform on the Main Stage without corporate sponsorship mandates or editorial pre-screening. Debate sessions are strictly open-forum.',
      },
      {
        heading: '03. Independent Legal Observer Presence',
        body: 'Qualified common-law observers remain stationed at perimeter gates throughout the 72-hour assembly window to protect attendee rights.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    kicker: 'DATA MINIMISATION // ZERO TRACKING',
    title: 'PRIVACY PROTOCOL',
    sections: [
      {
        heading: '01. Ephemeral Gate Verification',
        body: 'Enlistment records are purged within 14 days following festival conclusion. We do not sell, broker, or share attendee lists with third-party analytics firms.',
      },
      {
        heading: '02. Cash & Peer-to-Peer Settlement',
        body: 'All onsite markets, bars, and independent book stalls accept physical GBP notes, silver bullion, and Bitcoin Lightning alongside standard payment rails.',
      },
      {
        heading: '03. Photography & Consent Zones',
        body: 'Closed-door policy roundtables operate under Chatham House Rules with strictly no unauthorized recording.',
      },
    ],
  },
  media: {
    id: 'media',
    kicker: 'PRESS & INDEPENDENT BROADCASTERS',
    title: 'MEDIA DOSSIER',
    sections: [
      {
        heading: '01. Independent Press Accreditation',
        body: 'Substack writers, independent documentary crews, and community podcasters receive priority accreditation at the Main Stage press deck.',
      },
      {
        heading: '02. Decentralized Audio Feeds',
        body: 'Clean XLR Main Stage splits and uncompressed keynote stems are made available onsite to accredited citizen journalists.',
      },
      {
        heading: '03. Brand Kit & St. George Cross Assets',
        body: 'Official high-resolution Freedom Fest emblems and Main Stage running orders are included in the downloadable Roster Dossier.',
      },
    ],
  },
  signal: {
    id: 'signal',
    kicker: 'ENCRYPTED FIELD DISPATCHES',
    title: 'SIGNAL CHANNEL BROADCAST',
    sections: [
      {
        heading: '01. T-48H Coordinate Release',
        body: 'Exact what3words gate pin, shuttle pickup cadence from Loughborough Station, and weather advisories are transmitted 48 hours prior to opening.',
      },
      {
        heading: '02. Secret Guest Alerts',
        body: 'Surprise midnight acoustic sets and late-night comedy slots on the Main Stage are announced first on the encrypted broadcast feed.',
      },
    ],
  },
};
