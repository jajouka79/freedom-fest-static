import andrewBridgenImg from '../assets/images/speaker_andrew_bridgen.jpg';
import johnOlooneyImg from '../assets/images/speaker_john_olooney.jpg';
import catherineBlaicklockImg from '../assets/images/speaker_catherine_blaicklock.jpg';
import grahamMooreImg from '../assets/images/speaker_graham_moore.jpg';
import kamyarFayazImg from '../assets/images/speaker_kamyar_fayaz.jpg';
import richardDonaldsonImg from '../assets/images/speaker_richard_donaldson.jpg';
import willColeshillImg from '../assets/images/speaker_will_coleshill.jpg';
import type { ArtistDetailProfile } from './types';

export interface Speaker extends ArtistDetailProfile {
  number: string;
  focus: string;
  status: 'BOOKED';
}

export const SPEAKERS: Speaker[] = [
  {
    id: 'andrew-bridgen',
    publish: true,
    kind: 'Speaker',
    number: '01',
    title: 'Andrew Bridgen',
    roleTag: '',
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
    links: [
      { platform: 'website', label: 'Website', url: 'https://abridgen.uk/' },
      { platform: 'x', label: 'X', url: 'https://x.com/ABridgen' },
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/andrew_bridgen/',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        url: 'https://www.facebook.com/AndrewBridgenMP',
      },
      {
        platform: 'youtube',
        label: 'YouTube',
        url: 'https://www.youtube.com/channel/UCVPIiuqRi7a6Ox0zzjq-ELA',
      },
      { platform: 'telegram', label: 'Telegram', url: 'https://t.me/ABridgen' },
    ],
  },
  {
    id: 'john-olooney',
    publish: true,
    kind: 'Speaker',
    number: '02',
    title: "John O'Looney",
    roleTag: '',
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
    links: [
      { platform: 'x', label: 'X', url: 'https://x.com/OlooneyJohn' },
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/johno_looney/',
      },
      {
        platform: 'telegram',
        label: 'Telegram',
        url: 'https://t.me/joinchat/h8xGbIUKBrs1Y2U0',
      },
      { platform: 'website', label: 'Business Website', url: 'https://www.mkffs.co.uk/' },
    ],
  },
  {
    id: 'catherine-blaicklock',
    publish: true,
    kind: 'Speaker',
    number: '03',
    title: 'Catherine Blaicklock',
    roleTag: '',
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
    links: [
      { platform: 'x', label: 'X', url: 'https://x.com/blaiklockBP' },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        url: 'https://uk.linkedin.com/in/catherineblaiklock',
      },
    ],
  },
  {
    id: 'graham-moore',
    publish: true,
    kind: 'Speaker',
    number: '04',
    title: 'Graham Moore',
    alias: 'A.K.A Daddy Dragon',
    roleTag: '',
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
    links: [
      { platform: 'website', label: 'Daddy Dragon', url: 'https://daddydragon.co.uk/' },
      {
        platform: 'website',
        label: 'English Constitution Party',
        url: 'https://englishconstitutionparty.com/',
      },
      {
        platform: 'website',
        label: 'English Constitution Society',
        url: 'https://englishconstitutionsociety.co.uk/',
      },
      { platform: 'x', label: 'X', url: 'https://x.com/englishexit' },
      { platform: 'rumble', label: 'Rumble', url: 'https://rumble.com/c/DaddyDragonChannel' },
      {
        platform: 'bitchute',
        label: 'BitChute',
        url: 'https://old.bitchute.com/channel/TheEnglishConstitution/',
      },
      {
        platform: 'youtube',
        label: 'YouTube',
        url: 'https://www.youtube.com/@daddydragon2383',
      },
      { platform: 'substack', label: 'Substack', url: 'https://grahammoore.substack.com/' },
    ],
  },
  {
    id: 'kamyar-fayaz',
    publish: true,
    kind: 'Speaker',
    number: '05',
    title: 'Kamyar Fayaz',
    roleTag: '',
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
    links: [
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/kamxpersian/',
      },
      { platform: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@kamxpersian' },
    ],
  },
  {
    id: 'richard-donaldson',
    publish: true,
    kind: 'Speaker',
    number: '06',
    title: 'Richard Donaldson',
    roleTag: '',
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
    links: [
      {
        platform: 'website',
        label: 'Personal Website',
        url: 'https://www.richarddonaldson.uk/',
      },
      {
        platform: 'website',
        label: 'Frontline Alliance',
        url: 'https://frontlinealliance.org.uk/',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        url: 'https://www.facebook.com/share/1EP4WAc5cq/',
      },
      {
        platform: 'facebook',
        label: 'Facebook — Frontline Alliance',
        url: 'https://www.facebook.com/profile.php?id=61592029851107',
      },
      {
        platform: 'facebook',
        label: 'Facebook — Great British National Strike',
        url: 'https://www.facebook.com/GBNStrike',
      },
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/richard__donaldson/',
      },
      { platform: 'x', label: 'X (@rdonaldson91)', url: 'https://x.com/rdonaldson91' },
      {
        platform: 'x',
        label: 'X — Frontline Alliance',
        url: 'https://x.com/FrontlineAllian',
      },
      {
        platform: 'tiktok',
        label: 'TikTok (@rdonaldson91)',
        url: 'https://www.tiktok.com/@rdonaldson91',
      },
      {
        platform: 'tiktok',
        label: 'TikTok — The Richard Donaldson Show',
        url: 'https://www.tiktok.com/@thericharddonaldsonshow',
      },
      {
        platform: 'youtube',
        label: 'YouTube — The Richard Donaldson Show',
        url: 'https://www.youtube.com/@RichardDonaldsonShow',
      },
      {
        platform: 'podcast',
        label: 'Apple Podcasts',
        url: 'https://podcasts.apple.com/gb/podcast/the-richard-donaldson-show/id1892689316',
      },
      {
        platform: 'podcast',
        label: 'Spreaker Podcast',
        url: 'https://www.spreaker.com/podcast/the-richard-donaldson-show--6930803',
      },
    ],
  },
  {
    id: 'will-coleshill',
    publish: true,
    kind: 'Speaker',
    number: '07',
    title: 'Will Coleshill',
    roleTag: '',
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
    links: [
      { platform: 'website', label: 'Resistance GB', url: 'https://www.resistancegb.org/' },
      { platform: 'linktree', label: 'Linktree', url: 'https://linktr.ee/ResistanceGB' },
      { platform: 'x', label: 'X (@WillColeshill)', url: 'https://x.com/WillColeshill' },
      { platform: 'x', label: 'X (@GBResistance)', url: 'https://x.com/GBResistance' },
      {
        platform: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/resistance_gb/',
      },
      {
        platform: 'youtube',
        label: 'YouTube (Personal)',
        url: 'https://www.youtube.com/channel/UC2NDdKAmxKRgS2hJmn7rPdg',
      },
      {
        platform: 'youtube',
        label: 'YouTube (Resistance GB)',
        url: 'https://www.youtube.com/c/ResistanceGB',
      },
      { platform: 'telegram', label: 'Telegram', url: 'https://t.me/ResistanceGB' },
      { platform: 'odysee', label: 'Odysee', url: 'https://odysee.com/@ResistanceGB' },
      {
        platform: 'bitchute',
        label: 'BitChute',
        url: 'https://www.bitchute.com/channel/resistancegb/',
      },
      { platform: 'patreon', label: 'Patreon', url: 'https://www.patreon.com/c/rgbpodcast' },
      {
        platform: 'buymeacoffee',
        label: 'Buy Me a Coffee',
        url: 'https://www.buymeacoffee.com/ResistanceGB',
      },
    ],
  },
];
