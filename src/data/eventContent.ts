export const EVENT_CONTENT = {
  brand: {
    name: 'FREEDOM FEST',
    year: 2027,
    editionLabel: '5TH YEAR · 3-DAY WEEKEND',
    kicker: 'MUSIC, COMMUNITY & LIBERTY // LEICESTERSHIRE',
    websiteUrl: 'www.freedomfestleicester.co.uk',
    contactEmail: 'frpromotions@protonmail.com',
    stallsNotice: 'WANT A STALL OR TO PERFORM?',
    copyright: '© 2027 FREEDOM FEST LEICESTERSHIRE.',
  },

  dates: {
    targetIso: '2027-07-30T12:00:00+01:00',
    weekendLabel: 'Leicestershire · 3-Day Weekend',
    displayRange: '30 JULY – 1 AUGUST 2027',
    includedSummary: 'Camping, licensed bar & free parking',
  },

  hero: {
    line1: 'OUR HERITAGE.',
    line2: 'OUR FREEDOM.',
    line3: 'OUR FUTURE.',
    paragraph1:
      "Freedom Fest is an independent festival in the heart of Leicestershire, celebrating Britain's heritage as a cradle of freedom and individual liberty. Now entering its fifth year, it brings together people who value truth, integrity, freedom of thought and individual sovereignty.",
    paragraph2:
      'Through inspiring speakers, thought-provoking talks, workshops, live music and comedy, Freedom Fest provides a platform for independent voices, honest debate and informed discussion about the challenges facing our nation and the wider Western world.',
  },

  manifesto: {
    prefix: 'Freedom is our',
    highlight: 'inheritance.',
    suffix: 'Preserving it is our',
    outline: 'responsibility.',
    shortIntro:
      'Join us for the weekend of 30th July 2027 and enjoy live entertainment, crafts, stalls, activities, a fully licensed bar and camping.',
    extendedIntro:
      'Connect with like-minded people, discover new perspectives, forge lasting friendships and be part of a growing community that celebrates and champions freedom and individual liberty.',
  },

  venue: {
    sectionTitle: 'LEICESTERSHIRE GROUNDS, LE12',
    sectionIntro:
      'Set across private open countryside in the heart of Leicestershire—easy to reach from every corner of Britain, with spacious meadow camping and proper British hospitality all weekend.',
    name: 'LA FIELD GROUNDS',
    addressLine: 'WYMESWOLD LANE, LEICESTERSHIRE',
    postcode: 'LE12 6TF',
    shortLine: 'LA FIELD GROUNDS, WYMESWOLD LANE, LE12 6TF',
    accessNote:
      'EASY ACCESS VIA M1 & LOUGHBOROUGH STATION // REGULAR FESTIVAL SHUTTLES OPERATING ALL WEEKEND.',
    dispatchNote: '48-HOUR PRE-EVENT LOCATION DISPATCH',
  },

  tickets: {
    checkoutUrl: 'https://billetto.co.uk/e/freedom-fest-tickets-2101567/select',
    earlyBird: {
      id: 'billetto-early-bird',
      name: 'EARLY BIRD WEEKEND TICKET',
      shortTitle: 'EARLY BIRD WEEKEND',
      priceNumber: 64,
      priceFormatted: '£64',
      currency: 'GBP',
      badgeText: 'LIVE ON BILLETTO // EARLY BIRD',
      description:
        'Full weekend festival grounds pass with meadow camping at the special early-bird rate.',
      flyerSummary:
        'Full 3-day festival entry, talks, live music & comedy, meadow camping & free parking.',
      perks: [
        'Full 3-day festival entry (30 July – 1 August 2027)',
        'All talks, workshops, live music & comedy stages',
        'Weekend meadow camping & free on-site parking',
        'Licensed bar, independent stalls & festival activities',
      ],
    },
    dayTickets: {
      kicker: 'SINGLE-DAY ENTRY',
      title: 'DAY TICKETS',
      statusBadge: 'TO BE ANNOUNCED',
      priceLabel: 'TBA',
      subLabel: 'PRICING & RELEASE DATE TO BE ANNOUNCED',
      description:
        'Individual day tickets for Friday, Saturday, and Sunday will be released at a later date.',
      flyerSummary:
        'Friday, Saturday & Sunday single-day access to talks, live music, comedy, crafts & licensed bar.',
      perks: [
        'Full day access to talks, live music & comedy',
        'Crafts, independent stalls & licensed bar',
      ],
    },
    glamping: {
      kicker: 'BOUTIQUE CAMPING',
      title: 'GLAMPING & BELL TENTS',
      statusBadge: 'TO BE ANNOUNCED',
      priceLabel: 'TBA',
      subLabel: 'PACKAGES & PRICING TO BE ANNOUNCED',
      description:
        'Upgrade your weekend stay with pre-pitched canvas bell tents in our dedicated Leicestershire meadow.',
      flyerSummary:
        'Pre-pitched spacious canvas bell tents in our dedicated Leicestershire meadow.',
      perks: [
        'Pre-pitched spacious canvas bell tents',
        'Dedicated glamping field & cosy setup',
      ],
    },
  },
} as const;
