/**
 * Set to `true` to show the top festival updates ticker bar.
 */
export const ENABLE_TOP_NOTICE_BAR = false;

/**
 * Set to `true` to require the preview access code gate before viewing the site.
 */
export const ENABLE_ACCESS_GATE = false;

/**
 * Set to `true` to make artist and speaker cards clickable again.
 */
export const ENABLE_PROFILE_LINKS = false;

/**
 * Set to `true` to show the footer bottom bar (copyright, charter, privacy, press, organiser list).
 */
export const ENABLE_FOOTER_BOTTOM_BAR = false;

const EVENT_DATES_RANGE = '30 JULY – 1 AUGUST 2027';

export const EVENT_CONTENT = {
  brand: {
    name: 'FREEDOM FEST',
    year: 2027,
    editionLabel: '5TH YEAR · 3-DAY WEEKEND',
    kicker: 'WEEKEND FESTIVAL OF TALKS & MUSIC // LEICESTERSHIRE',
    websiteUrl: 'www.freedomfestleicester.co.uk',
    contactEmail: 'frpromotions@protonmail.com',
    stallsNotice: 'WANT A STALL OR TO PERFORM?',
    copyright: '© 2027 FREEDOM FEST LEICESTERSHIRE.',
  },

  dates: {
    targetIso: '2027-07-30T12:00:00+01:00',
    weekendLabel: 'Leicestershire · 3-Day Weekend',
    displayRange: EVENT_DATES_RANGE,
    includedSummary: 'Camping, licensed bar & free parking',
  },

  marquee: {
    showDates: false,
    items: [
      'LIVE MUSIC',
      'INSPIRING SPEAKERS',
      'CAMPING & COMMUNITY',
      'FREE SPEECH',
      'BRITISH HERITAGE',
      'LEICESTERSHIRE GROUNDS',
      'THE HEART OF ENGLAND',
      'CELEBRATING FREEDOM & LIBERTY',
      'FEARLESS COMEDY',
      'DEFEND OUR LIBERTIES',
      'INSPIRE THE FUTURE',
      EVENT_DATES_RANGE,
    ] as readonly string[],
  },

  hero: {
    line1: 'OUR HERITAGE.',
    line2: 'OUR FREEDOM.',
    line3: 'OUR FUTURE.',
    paragraph1:
      "Freedom Fest is an independent festival in the heart of Leicestershire, celebrating Britain's heritage as a cradle of freedom and liberty. Now entering its 5th year, it brings together people who value truth, integrity, freedom of speech and individual sovereignty.",
    paragraph2:
      'Through inspiring speakers, thought-provoking talks, workshops, live music and comedy, Freedom Fest provides a platform for independent voices, honest debate and informed discussion about the challenges facing our nation and the wider Western world.',
  },

  manifesto: {
    prefix: 'Freedom is our',
    highlight: 'inheritance.',
    suffix: 'Preserving it is our',
    outline: 'responsibility.',
  },

  venue: {
    sectionTitle: 'LEICESTERSHIRE GROUNDS, LE12',
    sectionIntro:
      'Set across private open countryside in the heart of Leicestershire - easy to reach from every corner of Britain. Festival camping in spacious meadows in the Leicestershire countryside.',
    name: 'Leicestershire Grounds',
    addressLine: 'TBA, LEICESTERSHIRE',
    postcode: 'TBA',
    shortLine: 'L ocation TBA',
    accessNote: 'EASY ACCESS VIA M1 & LOUGHBOROUGH STATION',
  },

  tickets: {
    checkoutUrl: (() => {
      const envUrl = (import.meta.env.VITE_TICKET_TAILOR_CHECKOUT_URL || '').trim();
      return /^https?:\/\/.+\..+/i.test(envUrl)
        ? envUrl
        : 'https://www.tickettailor.com/checkout/view-event/id/9647421/chk/c7a42ff9d02357d51c990fc6a1a3ee5a/';
    })(),
    earlyBird: {
      id: 'tickettailor-early-bird',
      name: 'EARLY BIRD WEEKEND TICKET',
      shortTitle: 'EARLY BIRD WEEKEND',
      priceNumber: 64,
      priceFormatted: '£64',
      currency: 'GBP',
      badgeText: 'LIVE ON TICKET TAILOR // EARLY BIRD',
      description:
        'Full weekend festival grounds pass with meadow camping at the special early-bird rate.',
      flyerSummary:
        'Full 3-day festival entry, talks, live music & comedy, meadow camping & free parking.',
      perks: [
        'Full 3-day festival entry (30 July – 1 August 2027)',
        'All talks, workshops, live music & comedy stages',
        'Weekend meadow camping & free on-site parking',
      ],
    },
    dayTickets: {
      kicker: 'SINGLE-DAY ENTRY',
      title: 'DAY TICKETS',
      statusBadge: 'TO BE ANNOUNCED',
      priceLabel: 'TBA',
      subLabel: 'PRICING & RELEASE DATE TO BE ANNOUNCED',
      flyerSummary:
        'Friday, Saturday & Sunday single-day access to talks, live music, comedy, crafts & licensed bar.',
      perks: [
        'Full single day festival entry (30 July – 1 August 2027)',
        'All talks, workshops, live music & comedy stages',
        'Free on-site parking',
      ],
    },
    glamping: {
      kicker: 'BOUTIQUE CAMPING',
      title: 'GLAMPING & BELL TENTS',
      statusBadge: 'TO BE ANNOUNCED',
      priceLabel: 'TBC',
      subLabel: 'PACKAGES & PRICING TO BE ANNOUNCED',
      flyerSummary:
        'Pre-pitched spacious canvas bell tents in our dedicated Leicestershire meadow.',
      perks: [
        'Pre-pitched spacious canvas bell tents',
        'Dedicated glamping field & cosy setup',
      ],
    },
  },
} as const;
