import mutineersImg from '../assets/images/artist_the_mutineers.png';
import darkEdgeImg from '../assets/images/artist_dark_edge.png';
import slicPicklesImg from '../assets/images/artist_slic_pickles.png';
import outOfKarmaImg from '../assets/images/artist_out_of_karma.png';
import benWhiteImg from '../assets/images/artist_ben_white.png';
import djIamIamImg from '../assets/images/artist_dj_iam_iam_wendy_j.png';
import type { ArtistDetailProfile } from './types';

export interface ArtistCard extends ArtistDetailProfile {
  tagOrder: 'red-first' | 'white-first';
  shadowAccent: 'red' | 'royal';
  timeLabel: string;
  statusHighlight: boolean;
}

export const ARTISTS: ArtistCard[] = [
  {
    id: 'out-of-karma',
    publish: false,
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
    publish: true,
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
    publish: true,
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
    publish: false,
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
    publish: true,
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
    roleTag: 'LIVE SINGER',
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
    publish: true,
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
