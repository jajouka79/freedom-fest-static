import { FlyerFeatureBox } from './types';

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
    tagline: 'CAMPING, LICENSED BAR & FREE PARKING',
    description:
      "Freedom Fest is an independent festival in the heart of Leicestershire, celebrating Britain's heritage as a cradle of freedom and individual liberty. Now entering its fifth year, it brings together people who value truth, integrity, freedom of speech and individual sovereignty.",
    featureBoxes: [
      {
        title: 'TALKS & DISCUSSION',
        description: 'Inspiring speakers, fresh perspectives and meaningful conversations.',
        accent: 'red',
      },
      {
        title: 'LIVE MUSIC',
        description: 'Independent artists, varied music, live bands.',
        accent: 'white',
      },
      {
        title: 'COMEDY',
        description: 'British wit, fearless satire, uncensored observations and plenty of laughter.',
        accent: 'red',
      },
      {
        title: 'FESTIVAL LIFE',
        description: 'Licensed bar, workshops, crafts, independent stalls & activities.',
        accent: 'white',
      },
    ] as FlyerFeatureBox[],
    tickets: {
      earlyBirdTitle: 'EARLY BIRD WEEKEND',
      earlyBirdPrice: '£64',
      earlyBirdDetails: 'Full 3 day entry, meadow camping & free parking.',
      dayTicketsTitle: 'DAY TICKETS',
      dayTicketsPrice: 'TBA',
      dayTicketsDetails: 'Friday, Saturday, Sunday single day festival entry.',
      glampingTitle: 'GLAMPING & BELL TENTS',
      glampingPrice: 'TBA',
      glampingDetails: 'Pre-pitched spacious bell tents.',
    },
    dock: {
      badgeLabel: 'TICKETS AND MORE INFO',
      websiteUrl: 'www.freedomfestleicester.co.uk',
      ticketUrl: 'https://www.freedomfestleicester.co.uk',
      qrCaption: 'SCAN FOR TICKETS',
      stallsNotice: 'WANT A STALL OR TO PERFORM?',
      contactEmail: 'frpromotions@protonmail.com',
    },
  },

  back: {
    anniversaryBadge: "Celebrating England's 1100th Birthday July 2027",
    headlinePrefix: 'FREEDOM IS OUR',
    headlineHighlight: 'INHERITANCE.',
    headlineSuffix: 'PRESERVING IT IS OUR',
    headlineOutline: 'RESPONSIBILITY.',
    artistsBadge: 'LIVE ARTISTS',
    artistsHeading: 'LIVE MUSIC & COMEDY',
    speakersBadge: 'GUEST SPEAKERS',
    speakersHeading: 'SPEAKERS & CONVERSATIONS',
    moreToComeLabel: '+ MORE TO COME',
    extraArtistBoxPrefix: 'Please send to',
    extraArtistBoxText: 'Andrew Lawrence, Katie Hopkins, Leo Kearse, Nicholas De Santo',
    sundayPrayersTitle: 'SUNDAY MORNING PRAYERS',
    sundayPrayersText:
      'Gather beneath the open Leicestershire sky for Sunday morning prayer, quiet reflection, and thanksgiving for faith, family, and freedom.',
  },
} as const;
