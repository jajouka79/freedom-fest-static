import andrewBridgenImg from '../assets/images/speaker_andrew_bridgen.jpg';
import johnOlooneyImg from '../assets/images/speaker_john_olooney.png';
import catherineBlaicklockImg from '../assets/images/speaker_catherine_blaicklock.png';
import grahamMooreImg from '../assets/images/speaker_graham_moore.jpg';
import kamyarFayazImg from '../assets/images/speaker_kamyar_fayaz.jpg';
import richardDonaldsonImg from '../assets/images/speaker_richard_donaldson.png';
import willColeshillImg from '../assets/images/speaker_will_coleshill.png';
import mutineersImg from '../assets/images/artist_the_mutineers.png';
import darkEdgeImg from '../assets/images/artist_dark_edge.png';
import slicPicklesImg from '../assets/images/artist_slic_pickles.png';
import outOfKarmaImg from '../assets/images/artist_out_of_karma.png';
import benWhiteImg from '../assets/images/artist_ben_white.png';
import djIamIamImg from '../assets/images/artist_dj_iam_iam_wendy_j.png';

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
    title: 'OPEN CONVERSATION',
    description:
      'Honest, respectful dialogue on personal liberty, public policy, and everyday freedoms—giving thoughtful speakers and curious minds room to connect.',
    venueLabel: 'OPEN FORUM // TALKS',
    statusLabel: 'OPEN FORUM',
    statusColorClass: 'text-brand-crimsonBright',
    badgeStyle: 'red',
    flagPlacement: 'corner',
    hoverBorder: 'red',
  },
  {
    number: '02',
    title: 'LIVE MUSIC & SOUND',
    description:
      'Original British rock, folk, acoustic sets, and uplifting live bands in our open-air arena—championing independent artists and great sound.',
    venueLabel: 'LIVE ARENA // MUSIC',
    statusLabel: 'ALL 3 DAYS',
    statusColorClass: 'text-white',
    badgeStyle: 'white',
    flagPlacement: 'top',
    hoverBorder: 'white',
  },
  {
    number: '03',
    title: 'BRITISH WIT & COMEDY',
    description:
      'Warm, fearless British satire and observational comedy that brings the crowd together through shared laughter and timeless good humour.',
    venueLabel: 'EVENING // COMEDY',
    statusLabel: 'GOOD HUMOUR',
    statusColorClass: 'text-brand-crimsonBright',
    badgeStyle: 'red',
    flagPlacement: 'corner',
    hoverBorder: 'red',
  },
  {
    number: '04',
    title: 'INDEPENDENT COMMUNITY',
    description:
      'Celebrating the spirit, hospitality, and resilience of local communities—supporting independent British farms, artisan food makers, and small presses.',
    venueLabel: 'VILLAGE: SOVEREIGN GUILD',
    statusLabel: 'LOCAL MAKERS',
    statusColorClass: 'text-emerald-400',
    badgeStyle: 'deep',
    flagPlacement: 'top',
    hoverBorder: 'red',
  },
];

export interface ArtistDetailProfile {
  id: string;
  kind: 'Artist' | 'Speaker';
  title: string;
  alias?: string;
  roleTag: string;
  category: 'Music' | 'Keynote & Debate' | 'Comedy';
  imageUrl: string;
  imageAlt: string;
  imagePositionClass?: string;
  imageFitClass?: string;
  shortDescription: string;
  extendedBio: string[];
  origin: string;
  sessionTitle: string;
  topics: string[];
  highlights: string[];
  scheduleLabel: string;
  statusLabel: string;
}

export interface HeadlinerCard extends ArtistDetailProfile {
  tagOrder: 'red-first' | 'white-first';
  shadowAccent: 'red' | 'royal';
  timeLabel: string;
  statusHighlight: boolean;
}

export const HEADLINERS: HeadlinerCard[] = [
  {
    id: 'out-of-karma',
    kind: 'Artist',
    title: 'OUT OF KARMA',
    alias: 'LEICESTER REGGAE',
    imageAlt: 'Out of Karma - Leicester Reggae band portrait',
    imageUrl: outOfKarmaImg,
    imagePositionClass: 'object-center',
    imageFitClass: 'object-contain bg-black',
    shortDescription:
      'Leicester roots reggae, soulful dub grooves, and uplifting conscious rhythms live on stage.',
    extendedBio: [
      'Hailing from Leicester, Out of Karma deliver an infectious blend of roots reggae, dub rhythms, and positive conscious lyricism forged in the East Midlands live scene.',
      'Combining tight rhythmic grooves, warm basslines, and heartfelt vocal harmonies, their Freedom Fest 2027 performance brings sunshine reggae spirit right to their Leicestershire home crowd.',
    ],
    origin: 'Leicester, UK',
    sessionTitle: 'Leicester Reggae Live Showcase',
    topics: ['Roots Reggae', 'Dub Grooves', 'Conscious Lyrics'],
    highlights: [
      'Home-county headline reggae set from Leicester favourites Out of Karma',
      'Heavy roots basslines, uplifting harmonies, and live percussion',
      'Feel-good open-air meadow session bringing the whole festival together',
    ],
    roleTag: 'LIVE BAND',
    tagOrder: 'red-first',
    shadowAccent: 'red',
    timeLabel: 'SCHEDULE: TBA',
    scheduleLabel: 'SCHEDULE: TBA',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Music',
  },
  {
    id: 'the-mutineers',
    kind: 'Artist',
    title: 'THE MUTINEERS',
    alias: 'REBEL ROCK PSYCHONAUTS',
    imageAlt: 'The Mutineers - Rebel Rock Psychonauts emblem',
    imageUrl: mutineersImg,
    shortDescription:
      'Rebel rock psychonauts delivering raw, outlaw anthems, driving basslines, and psychedelic riffs.',
    extendedBio: [
      'The Mutineers bring a tempest of rebel rock, high-seas maritime folklore, and psychedelic soundscapes to Freedom Fest 2027.',
      'Known as the "Rebel Rock Psychonauts", their blistering live sets combine razor-sharp guitar licks, driving rhythms, and unapologetic anthems celebrating defiance and independence.',
    ],
    origin: 'Great Britain',
    sessionTitle: 'Rebel Rock Psychonauts Live Performance',
    topics: ['Rebel Rock', 'Psychedelic Riffs', 'Outlaw Anthems'],
    highlights: [
      'High-energy live rock performance featuring original anthems',
      'Atmospheric stagecraft and signature psychonaut soundscapes',
      'Exclusive festival merch and vinyl signing in the Sovereign Guild',
    ],
    roleTag: 'LIVE BAND',
    tagOrder: 'white-first',
    shadowAccent: 'red',
    timeLabel: 'SCHEDULE: TBA',
    scheduleLabel: 'SCHEDULE: TBA',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Music',
  },
  {
    id: 'dark-edge',
    kind: 'Artist',
    title: 'DARK EDGE',
    alias: 'THE LOST BATTALION',
    imageAlt: 'Dark Edge - The Lost Battalion album art and band portrait',
    imageUrl: darkEdgeImg,
    shortDescription:
      'Heavy-hitting patriotic rock, soaring twin guitars, and anthemic power from The Lost Battalion.',
    extendedBio: [
      'Dark Edge steps onto the Freedom Fest stage with "The Lost Battalion", a hard-driving, anthemic rock experience forged in the spirit of British grit and steadfast loyalty.',
      'With thunderous percussion, soaring lead guitars, and commanding vocal deliveries, their live appearance is dedicated to honour, history, and unshakeable brotherhood.',
    ],
    origin: 'Great Britain',
    sessionTitle: 'The Lost Battalion: Heavy Anthemic Rock Showcase',
    topics: ['Anthemic Rock', 'Heavy Riffs', 'Heroic Ballads'],
    highlights: [
      'Full live performance of tracks from The Lost Battalion',
      'Epic twin-guitar solos and anthemic chorus arrangements',
      'Post-set meet-and-greet with the band in the festival grounds',
    ],
    roleTag: 'LIVE BAND',
    tagOrder: 'red-first',
    shadowAccent: 'royal',
    timeLabel: 'SCHEDULE: TBA',
    scheduleLabel: 'SCHEDULE: TBA',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Music',
  },
  {
    id: 'slic-pickles',
    kind: 'Artist',
    title: 'SLIC PICKLES',
    imageAlt: 'Slic Pickles live on stage at Freedom Fest',
    imageUrl: slicPicklesImg,
    shortDescription:
      'Electrifying live groove, powerhouse lead vocals, and dynamic British rhythm and blues.',
    extendedBio: [
      'Slic Pickles bring high-energy musicianship, soulful vocal harmonies, and irresistible rhythm to the Freedom Fest 2027 stage.',
      'Led by magnetic vocals and locked-in drum and bass grooves, their performance spans uplifting roots rock, blues-funk, and crowd-pleasing live jams crafted for festival crowds.',
    ],
    origin: 'Great Britain',
    sessionTitle: 'Live Soul, Rock & Groove Showcase',
    topics: ['Roots Rock', 'Soulful Vocals', 'Blues & Funk Groove'],
    highlights: [
      'Dynamic live performance with four-piece band and powerhouse lead vocals',
      'High-octane funk, rock, and soul arrangements',
      'Open-air meadow party set bringing attendees together',
    ],
    roleTag: 'LIVE BAND',
    tagOrder: 'white-first',
    shadowAccent: 'red',
    timeLabel: 'SCHEDULE: TBA',
    scheduleLabel: 'SCHEDULE: TBA',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Music',
  },
  {
    id: 'ben-white',
    kind: 'Artist',
    title: 'BEN WHITE',
    alias: 'THE KING OF SWING',
    imageAlt: 'Ben White - The King of Swing live portrait',
    imageUrl: benWhiteImg,
    imagePositionClass: 'object-top',
    shortDescription:
      'Timeless big-band swing, Rat Pack classics, and charismatic live vocals from The King of Swing.',
    extendedBio: [
      'Hailed as The King of Swing, Ben White brings vintage British charm, velvety crooner vocals, and irresistible big-band energy to Freedom Fest 2027.',
      'Blending golden-era swing standards, upbeat rhythm and jive favourites, and crowd-rousing showmanship, his live set brings classic sophistication and dancing to the meadow.',
    ],
    origin: 'Great Britain',
    sessionTitle: 'The King of Swing: Live Crooner & Swing Showcase',
    topics: ['Vintage Swing', 'Big-Band Classics', 'Live Crooning'],
    highlights: [
      'Classic swing, Rat Pack anthems, and upbeat dancefloor favourites',
      'Showstopping live vocal performance full of warmth and wit',
      'Feel-good open-air set bringing every generation together',
    ],
    roleTag: 'LIVE ARTIST',
    tagOrder: 'red-first',
    shadowAccent: 'royal',
    timeLabel: 'SCHEDULE: TBA',
    scheduleLabel: 'SCHEDULE: TBA',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Music',
  },
  {
    id: 'dj-iam-iam-wendy-j',
    kind: 'Artist',
    title: 'DJ IAM IAM FEAT. WENDY J',
    imageAlt: 'DJ Iam Iam feat. Wendy J portrait',
    imageUrl: djIamIamImg,
    imagePositionClass: 'object-center',
    shortDescription:
      'Deep tribal, Afrobeats, and DNB electronica fused with soulful, improvised live flute—sacred bass, shamanic rhythm, and pure sonic alchemy.',
    extendedBio: [
      'Enter a world where ancient meets modern. DJ Iam Iam delivers deep, tribal, Afrobeats and DNB electronica while Wendy Jane weaves soulful, improvised melodies on the flute—bringing a touch of magic to every beat.',
      'Together, they create a journey for the dancefloor. Expect sacred bass, shamanic rhythm, and pure sonic alchemy.',
    ],
    origin: 'United Kingdom',
    sessionTitle: 'Sacred Bass, Shamanic Rhythm & Live Flute Alchemy',
    topics: ['Tribal & Afrobeats', 'DNB Electronica', 'Improvised Live Flute'],
    highlights: [
      'Deep tribal, Afrobeats, and DNB electronica driven by DJ Iam Iam',
      'Soulful, improvised melodies on the flute by Wendy Jane',
      'An uplifting dancefloor journey blending sacred bass and shamanic rhythm',
    ],
    roleTag: 'LIVE DJ & FLUTE',
    tagOrder: 'white-first',
    shadowAccent: 'red',
    timeLabel: 'SCHEDULE: TBA',
    scheduleLabel: 'SCHEDULE: TBA',
    statusLabel: 'CONFIRMED',
    statusHighlight: true,
    category: 'Music',
  },
];

export interface BookedSpeaker extends ArtistDetailProfile {
  number: string;
  focus: string;
  status: 'BOOKED';
}

export const BOOKED_SPEAKERS: BookedSpeaker[] = [
  {
    id: 'andrew-bridgen',
    kind: 'Speaker',
    number: '01',
    title: 'Andrew Bridgen',
    roleTag: 'SPEAKER 01',
    category: 'Keynote & Debate',
    imageUrl: andrewBridgenImg,
    imageAlt: 'Portrait of Andrew Bridgen',
    imagePositionClass: 'object-top',
    shortDescription:
      'Parliamentary accountability, informed consent, and defending democratic principles.',
    focus: 'Parliamentary accountability, informed consent, and defending democratic principles.',
    extendedBio: [
      'Serving as Member of Parliament for North West Leicestershire from 2010 to 2024, Andrew Bridgen built a reputation for speaking openly on constituent representation, institutional scrutiny, and medical ethics.',
      'At Freedom Fest 2027, right in his home county of Leicestershire, he shares reflections from inside Westminster, lessons on civic courage, and why local community engagement remains the cornerstone of British democracy.',
    ],
    origin: 'North West Leicestershire, UK',
    sessionTitle: 'Westminster, Accountability & The Future of Free Debate',
    topics: ['Democratic Accountability', 'Informed Consent', 'Constituent Representation'],
    highlights: [
      'Keynote address followed by open audience questions',
      'First-hand insights into parliamentary procedure and public scrutiny',
      'Local Leicestershire welcome and community Q&A session',
    ],
    scheduleLabel: 'DATE & TIME TBA',
    statusLabel: 'BOOKED',
    status: 'BOOKED',
  },
  {
    id: 'john-olooney',
    kind: 'Speaker',
    number: '02',
    title: "John O'Looney",
    roleTag: 'SPEAKER 02',
    category: 'Keynote & Debate',
    imageUrl: johnOlooneyImg,
    imageAlt: "Portrait of John O'Looney",
    imagePositionClass: 'object-top',
    shortDescription:
      'Personal testimony, public transparency, and building resilient local communities.',
    focus: 'Personal testimony, public transparency, and building resilient local communities.',
    extendedBio: [
      "An independent British funeral director based in Milton Keynes, John O'Looney has become a widely recognised grassroots speaker known for candidly sharing his real-world observations and advocating for open public inquiry.",
      'His talk focuses on integrity in everyday work, standing firm on personal conscience, and practical steps neighbours can take to support families and small businesses locally.',
    ],
    origin: 'Milton Keynes, UK',
    sessionTitle: 'Honest Witness & Resilient Neighbourhoods',
    topics: ['Public Transparency', 'Conscience & Integrity', 'Local Mutual Aid'],
    highlights: [
      'Plain-spoken talk focused on family, community trust, and accountability',
      'Practical discussion on supporting independent local tradespeople',
      'Time set aside afterwards to meet guests in the community area',
    ],
    scheduleLabel: 'DATE & TIME TBA',
    statusLabel: 'BOOKED',
    status: 'BOOKED',
  },
  {
    id: 'catherine-blaicklock',
    kind: 'Speaker',
    number: '03',
    title: 'Catherine Blaicklock',
    roleTag: 'SPEAKER 03',
    category: 'Keynote & Debate',
    imageUrl: catherineBlaicklockImg,
    imageAlt: 'Portrait of Catherine Blaicklock',
    imagePositionClass: 'object-top',
    shortDescription:
      'Constitutional heritage, British independence, and protecting freedom of speech.',
    focus: 'Constitutional heritage, British independence, and protecting freedom of speech.',
    extendedBio: [
      'Catherine Blaicklock is a British political campaigner, writer, and former party founder known for championing national sovereignty, free speech protections, and straightforward civic participation.',
      'In this session, she traces the enduring value of Britain’s common-law heritage, why open public debate must be protected across generations, and how ordinary citizens can shape public life.',
    ],
    origin: 'Norfolk & East Midlands, UK',
    sessionTitle: 'British Liberty, Free Speech & Constitutional Heritage',
    topics: ['Constitutional Heritage', 'Freedom of Speech', 'Civic Participation'],
    highlights: [
      'Accessible look at Magna Carta principles and modern free expression',
      'Encouragement for grassroots writers, organisers, and new community voices',
      'Interactive Q&A with festival guests',
    ],
    scheduleLabel: 'DATE & TIME TBA',
    statusLabel: 'BOOKED',
    status: 'BOOKED',
  },
  {
    id: 'graham-moore',
    kind: 'Speaker',
    number: '04',
    title: 'Graham Moore',
    alias: 'A.K.A Daddy Dragon',
    roleTag: 'SPEAKER 04',
    category: 'Keynote & Debate',
    imageUrl: grahamMooreImg,
    imageAlt: 'Portrait of Graham Moore (Daddy Dragon)',
    imagePositionClass: 'object-top',
    shortDescription:
      'English constitutional history, common law liberties, and grassroots civic participation.',
    focus: 'English constitutional history, common law liberties, and grassroots civic participation.',
    extendedBio: [
      'Known to audiences across the UK as Daddy Dragon, Graham Moore is a lifelong constitutional activist, speaker, and storyteller dedicated to making English legal history lively and practical.',
      'Combining sharp humour with deep knowledge of jury trials, peaceful assembly, and local self-governance, his talk equips listeners with confidence in their historic rights and responsibilities.',
    ],
    origin: 'England, UK',
    sessionTitle: 'Common Law, Peaceful Assembly & The Power of the People',
    topics: ['English Common Law', 'Trial by Jury', 'Grassroots Activism'],
    highlights: [
      'Energetic talk blending history, storytelling, and British wit',
      'Clear breakdown of everyday peaceful assembly principles',
      'Informal community fireside chat in the guild area',
    ],
    scheduleLabel: 'DATE & TIME TBA',
    statusLabel: 'BOOKED',
    status: 'BOOKED',
  },
  {
    id: 'kamyar-fayaz',
    kind: 'Speaker',
    number: '05',
    title: 'Kamyar Fayaz',
    roleTag: 'SPEAKER 05',
    category: 'Keynote & Debate',
    imageUrl: kamyarFayazImg,
    imageAlt: 'Portrait of Kamyar Fayaz',
    imagePositionClass: 'object-top',
    shortDescription:
      'Cultural resilience, sovereign heritage, and freedom across borders.',
    focus: 'Cultural resilience, sovereign heritage, and freedom across borders.',
    extendedBio: [
      'Kamyar Fayaz is a passionate advocate for liberty, sovereignty, and cultural resilience. Bringing a unique perspective on individual rights and national identity, he speaks on standing firm against overreach and championing freedom.',
      'At Freedom Fest 2027, Kamyar shares insights on grassroots unity, standing up for self-determination, and the enduring power of sovereign communities.',
    ],
    origin: 'United Kingdom',
    sessionTitle: 'Sovereignty, Heritage & The Global Fight for Liberty',
    topics: ['Sovereignty', 'Cultural Resilience', 'Individual Liberty'],
    highlights: [
      'Inspiring talk on sovereign rights and cultural heritage',
      'Discussion on grassroots unity and international liberty networks',
      'Q&A and meet-up with festival guests',
    ],
    scheduleLabel: 'DATE & TIME TBA',
    statusLabel: 'BOOKED',
    status: 'BOOKED',
  },
  {
    id: 'richard-donaldson',
    kind: 'Speaker',
    number: '06',
    title: 'Richard Donaldson',
    roleTag: 'SPEAKER 06',
    category: 'Keynote & Debate',
    imageUrl: richardDonaldsonImg,
    imageAlt: 'Portrait of Richard Donaldson',
    imagePositionClass: 'object-top',
    shortDescription:
      'Community alliance, grassroots activism, and frontline resilience.',
    focus: 'Community alliance, grassroots activism, and frontline resilience.',
    extendedBio: [
      'Richard Donaldson serves on the HQ team for the Frontline Alliance, bringing years of dedicated grassroots advocacy, public engagement, and veteran-led community organizing.',
      'At Freedom Fest 2027, Richard discusses the vital importance of local solidarity, standing shoulder-to-shoulder with independent communities, and building resilient civic structures across the UK.',
    ],
    origin: 'United Kingdom',
    sessionTitle: 'Frontline Alliance: Grassroots Solidarity & Community Resilience',
    topics: ['Grassroots Activism', 'Community Solidarity', 'Civic Resilience'],
    highlights: [
      'Key insights on organizing and uniting local British communities',
      'Discussion on veteran leadership and frontline alliance initiatives',
      'Open Q&A and community conversation session',
    ],
    scheduleLabel: 'DATE & TIME TBA',
    statusLabel: 'BOOKED',
    status: 'BOOKED',
  },
  {
    id: 'will-coleshill',
    kind: 'Speaker',
    number: '07',
    title: 'Will Coleshill',
    roleTag: 'SPEAKER 07',
    category: 'Keynote & Debate',
    imageUrl: willColeshillImg,
    imageAlt: 'Portrait of Will Coleshill',
    imagePositionClass: 'object-top',
    shortDescription:
      'Independent journalism, citizen reporting with Resistance GB, and defending free speech.',
    focus: 'Independent journalism, citizen reporting with Resistance GB, and defending free speech.',
    extendedBio: [
      'Will Coleshill is a British independent journalist, videographer, and founder of the grassroots media platform Resistance GB, as well as a reporter and commentator with UK Column.',
      'A former local councillor who turned to citizen journalism, he is known for on-the-ground street reporting, interviewing everyday Britons, and examining civil liberties, media accountability, and open public debate across the UK.',
    ],
    origin: 'London & United Kingdom',
    sessionTitle: 'Citizen Journalism, Resistance GB & Protecting Free Speech',
    topics: ['Citizen Journalism', 'Free Speech', 'Independent Media'],
    highlights: [
      'First-hand insights from on-the-ground independent reporting across the UK',
      'Discussion on building grassroots media platforms and covering public debate',
      'Open audience Q&A and conversation session',
    ],
    scheduleLabel: 'DATE & TIME TBA',
    statusLabel: 'BOOKED',
    status: 'BOOKED',
  },
];

export interface RosterEntry {
  id: string;
  name: string;
  scheduleLabel: string;
  discipline: 'Music' | 'Keynote & Debate' | 'Comedy' | 'Workshop';
  summary: string;
  status: 'CONFIRMED' | 'BOOKED' | 'SCHEDULED' | 'SPECIAL GUEST';
}

export const FULL_ROSTER: RosterEntry[] = [
  {
    id: 'r-out-of-karma',
    name: 'OUT OF KARMA (LEICESTER REGGAE)',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Leicester roots reggae, soulful dub grooves, and uplifting conscious rhythms live on stage.',
    status: 'CONFIRMED',
  },
  {
    id: 'r-slic-pickles',
    name: 'SLIC PICKLES',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Electrifying live groove, powerhouse lead vocals, and dynamic British rhythm and blues.',
    status: 'CONFIRMED',
  },
  {
    id: 'r-mutineers',
    name: 'THE MUTINEERS (REBEL ROCK PSYCHONAUTS)',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Rebel rock psychonauts delivering raw, outlaw anthems, driving basslines, and psychedelic riffs.',
    status: 'CONFIRMED',
  },
  {
    id: 'r-dark-edge',
    name: 'DARK EDGE (THE LOST BATTALION)',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Heavy-hitting patriotic rock, soaring twin guitars, and anthemic power from The Lost Battalion.',
    status: 'CONFIRMED',
  },
  {
    id: 'r-ben-white',
    name: 'BEN WHITE (THE KING OF SWING)',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Timeless big-band swing, Rat Pack classics, and charismatic live vocals from The King of Swing.',
    status: 'CONFIRMED',
  },
  {
    id: 'r-dj-iam-iam',
    name: 'DJ IAM IAM FEAT. WENDY J',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Deep tribal, Afrobeats, and DNB electronica fused with soulful improvised live flute—sacred bass, shamanic rhythm, and pure sonic alchemy.',
    status: 'CONFIRMED',
  },
  {
    id: 's7',
    name: 'WILL COLESHILL',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'Independent journalism, citizen reporting with Resistance GB, and defending free speech.',
    status: 'BOOKED',
  },
  {
    id: 's6',
    name: 'RICHARD DONALDSON',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'Community alliance, grassroots activism, and frontline resilience.',
    status: 'BOOKED',
  },
  {
    id: 's5',
    name: 'KAMYAR FAYAZ',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'Cultural resilience, sovereign heritage, and freedom across borders.',
    status: 'BOOKED',
  },
  {
    id: 's4',
    name: 'GRAHAM MOORE (A.K.A DADDY DRAGON)',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'English constitutional history, common law liberties, and grassroots civic participation.',
    status: 'BOOKED',
  },
  {
    id: 'r4',
    name: 'ALBION ACOUSTIC & FOLK COLLECTIVE',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'East Midlands indie-folk and roots musicians performing live at Freedom Fest.',
    status: 'CONFIRMED',
  },
  {
    id: 'r6',
    name: 'MIDLANDS COMEDY COLLECTIVE',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Comedy',
    summary: 'Evening stand-up and sharp observational satire celebrating British humour.',
    status: 'CONFIRMED',
  },
  {
    id: 'r5',
    name: 'COMMON LAW & COMMUNITY ECONOMICS',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'Legal voices and local enterprise founders on practical financial independence.',
    status: 'CONFIRMED',
  },
  {
    id: 's1',
    name: 'ANDREW BRIDGEN',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'Parliamentary accountability, informed consent, and defending democratic principles.',
    status: 'BOOKED',
  },
  {
    id: 's2',
    name: "JOHN O'LOONEY",
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'Personal testimony, public transparency, and building resilient local communities.',
    status: 'BOOKED',
  },
  {
    id: 'r9',
    name: 'HEADLINE BAND [TBA]',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Special evening live band announced ahead of opening day.',
    status: 'SPECIAL GUEST',
  },
  {
    id: 'r8',
    name: 'BRITISH FARM & HOMESTEAD GUILD',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Workshop',
    summary: 'Independent British farming, sustainable growing, and local food co-ops.',
    status: 'CONFIRMED',
  },
  {
    id: 's3',
    name: 'CATHERINE BLAICKLOCK',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Keynote & Debate',
    summary: 'Constitutional heritage, British independence, and protecting freedom of speech.',
    status: 'BOOKED',
  },
  {
    id: 'r7',
    name: 'THE HERITAGE ACOUSTIC CHOIR',
    scheduleLabel: 'DATE & TIME TBA',
    discipline: 'Music',
    summary: 'Folk ballads, brass accompaniment, and uplifting closing harmonies.',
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
    title: 'ARRIVAL DETAILS',
    description:
      'Exact gate directions, what3words pin, and digital entry passes are sent to ticket holders 48 hours before gates open.',
    accent: 'red',
  },
  {
    id: 'camping',
    icon: 'camping',
    title: 'MEADOW CAMPING INCLUDED',
    description:
      'Every weekend pass includes tent pitch space in the orchard meadows, solar-heated showers, and fresh borehole water.',
    accent: 'white',
  },
  {
    id: 'defence',
    icon: 'shield',
    title: 'PEACEFUL ASSEMBLY',
    description:
      'Hosted privately on dedicated farmland with friendly stewards and legal observers ensuring a safe, welcoming festival.',
    accent: 'red',
  },
  {
    id: 'trade',
    icon: 'currency_pound',
    title: 'FLEXIBLE LOCAL TRADE',
    description:
      'Artisan food stalls, craft drinks, and independent bookshop tents welcoming cards, physical cash, silver, and Bitcoin.',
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
    tierLabel: 'PASS 01 // SINGLE DAY',
    name: 'DAY PASS',
    price: 79,
    featured: false,
    ctaLabel: 'SELECT DAY PASS',
    features: [
      { label: 'Single Day Access (Any Day, July 27 – Aug 2)', included: true },
      { label: 'Full Live Music & Talks Access', included: true },
      { label: 'Artisan Market & Community Village Entry', included: true },
      { label: 'Overnight Meadow Camping (Weekend Passes Only)', included: false },
    ],
  },
  {
    id: 'weekend-dissident',
    tierLabel: 'PASS 02 // FULL 3 DAYS',
    name: 'WEEKEND PASS',
    price: 189,
    featured: true,
    badgeText: 'MOST POPULAR CHOICE',
    ctaLabel: 'BOOK WEEKEND PASS',
    features: [
      { label: 'Full 3-Day Grounds & Festival Access', included: true },
      { label: 'Meadow Tent Pitching & Solar Showers Included', included: true },
      { label: 'Access to Community Workshops & Q&A Sessions', included: true },
      { label: 'Printed Commemorative Programme & Handbook', included: true },
    ],
  },
  {
    id: 'vip-sovereign',
    tierLabel: 'PASS 03 // PATRON EXPERIENCE',
    name: 'VIP PATRON PASS',
    price: 395,
    featured: false,
    ctaLabel: 'BOOK PATRON PASS',
    features: [
      { label: 'All 3 Days Grounds & Patron Hospitality Lounge', included: true },
      { label: 'Evening Dinner with Speakers & Musicians', included: true },
      { label: 'Pre-Pitched Luxury Bell Tent Accommodation', included: true },
      { label: 'Full Digital Archive of Festival Talks & Sets', included: true },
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
    kicker: 'COMMUNITY PRINCIPLES // LEICESTERSHIRE',
    title: 'COMMUNITY CHARTER',
    sections: [
      {
        heading: '01. Private Farmland & Welcoming Spirit',
        body: 'Freedom Fest 2027 is hosted privately on scenic agricultural grounds in Leicestershire from July 27 to August 2, 2027. All guests share a commitment to peaceful assembly, mutual respect, and caring for the countryside.',
      },
      {
        heading: '02. Free Expression & Open Dialogue',
        body: 'Musicians, speakers, and comedians perform free from corporate sponsorship mandates, fostering open discussion and creative freedom.',
      },
      {
        heading: '03. Supportive Stewards & Legal Observers',
        body: 'Friendly stewards and qualified legal observers are present throughout the festival to help every guest enjoy a smooth, safe, and memorable gathering.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    kicker: 'DATA MINIMISATION // GUEST RESPECT',
    title: 'PRIVACY NOTICE',
    sections: [
      {
        heading: '01. Minimal Guest Information',
        body: 'Booking details are used solely to issue entry passes and send arrival directions. We never sell or share attendee lists with third-party advertisers.',
      },
      {
        heading: '02. Flexible Payment Options',
        body: 'Onsite food vendors, craft makers, and independent bookstalls welcome standard cards, physical GBP cash, silver bullion, and Bitcoin Lightning.',
      },
      {
        heading: '03. Respectful Recording Policy',
        body: 'Community workshops and Q&A roundtables encourage candid conversation under Chatham House spirit where requested by moderators.',
      },
    ],
  },
  media: {
    id: 'media',
    kicker: 'PRESS & INDEPENDENT CREATORS',
    title: 'PRESS & MEDIA',
    sections: [
      {
        heading: '01. Independent Press Accreditation',
        body: 'Journalists, writers, documentary filmmakers, and community podcasters receive accreditation at the festival hospitality desk.',
      },
      {
        heading: '02. Clean Audio Feeds',
        body: 'Line-level live audio feeds and keynote recordings are shared onsite with accredited independent creators.',
      },
      {
        heading: '03. Festival Programme & Assets',
        body: 'Official high-resolution Freedom Fest emblems and the full running order are included in the downloadable programme.',
      },
    ],
  },
  signal: {
    id: 'signal',
    kicker: 'PRE-EVENT UPDATES & ARRIVAL',
    title: 'EVENT UPDATES & SHUTTLES',
    sections: [
      {
        heading: '01. 48-Hour Arrival Dispatch',
        body: 'Exact gate what3words pin, Loughborough Station shuttle times, and weekend weather tips are sent 48 hours prior to opening.',
      },
      {
        heading: '02. Late-Night Set Announcements',
        body: 'Surprise acoustic sessions and schedule updates across the festival are shared first with registered guests.',
      },
    ],
  },
};
