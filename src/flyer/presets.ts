import { ARTISTS } from '../data/artists';
import { SPEAKERS } from '../data/speakers';
import { FLYER_CONTENT } from './flyerContent';
import { FlyerConfig } from './types';

export const PUBLISHED_ARTISTS = ARTISTS.filter((a) => a.publish);
export const PUBLISHED_SPEAKERS = SPEAKERS.filter((s) => s.publish);

export const DEFAULT_FREEDOM_FEST_FLYER: FlyerConfig = {
  theme: 'website-royal',
  sideMode: 'double-sided',

  logoScale: 100,
  topBannerLeft: FLYER_CONTENT.brand.kicker,
  topBannerRight: FLYER_CONTENT.brand.editionLabel,
  heroLine1: FLYER_CONTENT.front.heroLine1,
  heroLine2: FLYER_CONTENT.front.heroLine2,
  heroLine3: FLYER_CONTENT.front.heroLine3,
  tickerDates: FLYER_CONTENT.front.dates,
  tickerTagline: FLYER_CONTENT.front.tagline,

  featureBoxes: FLYER_CONTENT.front.featureBoxes.map((box) => ({
    title: box.title,
    description: box.description,
    accent: box.accent,
  })),

  earlyBirdTitle: FLYER_CONTENT.front.tickets.earlyBirdTitle,
  earlyBirdPrice: FLYER_CONTENT.front.tickets.earlyBirdPrice,
  earlyBirdDetails: FLYER_CONTENT.front.tickets.earlyBirdDetails,
  dayTicketsTitle: FLYER_CONTENT.front.tickets.dayTicketsTitle,
  dayTicketsPrice: FLYER_CONTENT.front.tickets.dayTicketsPrice,
  dayTicketsDetails: FLYER_CONTENT.front.tickets.dayTicketsDetails,
  glampingTitle: FLYER_CONTENT.front.tickets.glampingTitle,
  glampingPrice: FLYER_CONTENT.front.tickets.glampingPrice,
  glampingDetails: FLYER_CONTENT.front.tickets.glampingDetails,
  showGlampingPhoto: true,

  backAnniversaryBadge: FLYER_CONTENT.back.anniversaryBadge,
  backHeadlinePrefix: FLYER_CONTENT.back.headlinePrefix,
  backHeadlineHighlight: FLYER_CONTENT.back.headlineHighlight,
  backHeadlineSuffix: FLYER_CONTENT.back.headlineSuffix,
  backHeadlineOutline: FLYER_CONTENT.back.headlineOutline,
  backIntro: FLYER_CONTENT.front.description,
  showPortraits: true,
  artistsHeading: FLYER_CONTENT.back.artistsHeading,
  artistCards: [
    ...PUBLISHED_ARTISTS.map((a) => ({
      id: a.id,
      title: a.title,
      subtitle: a.alias ?? a.roleTag,
      imageUrl: a.imageUrl,
      imageFitClass: a.imageFitClass,
      imagePositionClass: a.imagePositionClass,
    })),
    {
      id: 'send-to-note',
      title: FLYER_CONTENT.back.extraArtistBoxPrefix,
      subtitle: FLYER_CONTENT.back.extraArtistBoxText,
    },
  ],
  artistNames: PUBLISHED_ARTISTS.map((a) => (a.alias ? `${a.title} — ${a.alias}` : a.title)),
  speakersHeading: FLYER_CONTENT.back.speakersHeading,
  speakerCards: PUBLISHED_SPEAKERS.map((s) => ({
    id: s.id,
    title: s.title,
    subtitle: s.alias ?? '',
    imageUrl: s.imageUrl,
    imagePositionClass: s.imagePositionClass ?? 'object-top',
  })),
  speakerNames: PUBLISHED_SPEAKERS.map((s) => (s.alias ? `${s.title} (${s.alias})` : s.title)),
  showSundayPrayers: true,
  sundayPrayersIcon: 'st-james',
  sundayPrayersTitle: FLYER_CONTENT.back.sundayPrayersTitle,
  sundayPrayersText: FLYER_CONTENT.back.sundayPrayersText,

  websiteUrl: FLYER_CONTENT.front.dock.websiteUrl,
  ticketUrl: FLYER_CONTENT.front.dock.ticketUrl,
  qrCaption: FLYER_CONTENT.front.dock.qrCaption,
  stallsNotice: FLYER_CONTENT.front.dock.stallsNotice,
  contactEmail: FLYER_CONTENT.front.dock.contactEmail,
  footerCopyright: FLYER_CONTENT.brand.copyright,

  includeBleed: false,
  showCropMarks: true,
  showSafeGuides: false,
};

export { mergeFlyerConfig, updateFlyerOverride } from './configMerge';
