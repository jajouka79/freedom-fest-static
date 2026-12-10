import { FlyerPillar } from './types';

/**
 * Dedicated copy source for the A5 Print Flyer.
 * Edit flyer text here independently of the main festival website.
 */
export const FLYER_CONTENT = {
  brand: {
    name: 'FREEDOM FEST',
    year: 2027,
    editionLabel: '5TH YEAR · 3-DAY WEEKEND',
    kicker: 'MUSIC, COMMUNITY & LIBERTY // LEICESTERSHIRE',
    copyright: '© 2027 FREEDOM FEST LEICESTERSHIRE',
  },

  front: {
    heroLine1: 'OUR HERITAGE.',
    heroLine2: 'OUR FREEDOM.',
    heroLine3: 'OUR FUTURE.',
    dates: '30 JULY – 1 AUGUST 2027',
    venue: 'LA FIELD GROUNDS, WYMESWOLD LANE, LE12 6TF',
    tagline: 'CAMPING, LICENSED BAR & FREE PARKING',
    introSummary:
      'Enjoy live entertainment, crafts, stalls, activities, a fully licensed bar and camping.',
    description:
      "Freedom Fest is an independent festival in the heart of Leicestershire, celebrating Britain's heritage as a cradle of freedom and individual liberty. Now entering its fifth year, it brings together people who value truth, integrity, freedom of speech and individual sovereignty.",
    pillars: [
      {
        title: 'TALKS & DISCUSSION',
        description: 'Inspiring speakers, fresh perspectives and meaningful conversations.',
        accent: 'red',
      },
      {
        title: 'LIVE MUSIC',
        description: 'Independent artists, original music and live bands across three days.',
        accent: 'white',
      },
      {
        title: 'COMEDY',
        description: 'British wit, fearless satire and plenty of laughter.',
        accent: 'red',
      },
      {
        title: 'FESTIVAL LIFE',
        description: 'Explore workshops, crafts, independent stalls and activities.',
        accent: 'white',
      },
    ] as FlyerPillar[],
    tickets: {
      earlyBirdTitle: 'EARLY BIRD WEEKEND',
      earlyBirdPrice: '£64',
      earlyBirdDetails:
        'Full 3-day festival entry, talks, live music & comedy, meadow camping & free parking.',
      dayTicketsTitle: 'DAY TICKETS',
      dayTicketsPrice: 'TBA',
      dayTicketsDetails:
        'Friday, Saturday & Sunday single-day access to talks, live music, comedy, crafts & licensed bar.',
      glampingTitle: 'GLAMPING & BELL TENTS',
      glampingPrice: 'TBA',
      glampingDetails:
        'Pre-pitched spacious canvas bell tents in our dedicated Leicestershire meadow.',
    },
    dock: {
      badgeLabel: 'TICKETS AND MORE INFO',
      websiteUrl: 'www.freedomfestleicester.co.uk',
      ticketUrl: 'https://billetto.co.uk/e/freedom-fest-tickets-2101567/select',
      qrCaption: 'SCAN FOR TICKETS',
      stallsNotice: 'WANT A STALL OR TO PERFORM?',
      contactEmail: 'frpromotions@protonmail.com',
    },
  },

  back: {
    headlinePrefix: 'FREEDOM IS OUR',
    headlineHighlight: 'INHERITANCE.',
    headlineSuffix: 'PRESERVING IT IS OUR',
    headlineOutline: 'RESPONSIBILITY.',
    artistsBadge: 'LIVE ARTISTS',
    artistsHeading: 'LIVE MUSIC & COMEDY',
    speakersBadge: 'GUEST SPEAKERS',
    speakersHeading: 'SPEAKERS & CONVERSATIONS',
    moreToComeLabel: '+ MORE TO COME',
  },
} as const;
