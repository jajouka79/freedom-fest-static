import { ARTISTS } from '../data/artists';
import { EVENT_CONTENT } from '../data/eventContent';
import { PILLARS } from '../data/pillars';
import { SPEAKERS } from '../data/speakers';
import { FlyerConfig } from './types';

export const PUBLISHED_ARTISTS = ARTISTS.filter((a) => a.publish);
export const PUBLISHED_SPEAKERS = SPEAKERS.filter((s) => s.publish);

export const DEFAULT_FREEDOM_FEST_FLYER: FlyerConfig = {
  theme: 'website-royal',
  sideMode: 'double-sided',

  logoScale: 100,
  topBannerLeft: EVENT_CONTENT.brand.kicker,
  topBannerRight: EVENT_CONTENT.brand.editionLabel,
  heroLine1: EVENT_CONTENT.hero.line1,
  heroLine2: EVENT_CONTENT.hero.line2,
  heroLine3: EVENT_CONTENT.hero.line3,
  tickerDates: EVENT_CONTENT.dates.displayRange,
  tickerVenue: EVENT_CONTENT.venue.shortLine,
  tickerTagline: EVENT_CONTENT.dates.includedSummary.toUpperCase(),
  heroIntro: EVENT_CONTENT.manifesto.shortIntro,

  pillars: PILLARS.map((p) => ({
    title: p.title,
    description: p.description,
    accent: p.accent,
  })),

  earlyBirdTitle: EVENT_CONTENT.tickets.earlyBird.shortTitle,
  earlyBirdPrice: EVENT_CONTENT.tickets.earlyBird.priceFormatted,
  earlyBirdDetails: EVENT_CONTENT.tickets.earlyBird.flyerSummary,
  dayTicketsTitle: EVENT_CONTENT.tickets.dayTickets.title,
  dayTicketsPrice: EVENT_CONTENT.tickets.dayTickets.priceLabel,
  dayTicketsDetails: EVENT_CONTENT.tickets.dayTickets.flyerSummary,
  glampingTitle: EVENT_CONTENT.tickets.glamping.title,
  glampingPrice: EVENT_CONTENT.tickets.glamping.priceLabel,
  glampingDetails: EVENT_CONTENT.tickets.glamping.flyerSummary,
  showGlampingPhoto: true,

  backHeadlinePrefix: EVENT_CONTENT.manifesto.prefix.toUpperCase(),
  backHeadlineHighlight: EVENT_CONTENT.manifesto.highlight.toUpperCase(),
  backHeadlineSuffix: EVENT_CONTENT.manifesto.suffix.toUpperCase(),
  backHeadlineOutline: EVENT_CONTENT.manifesto.outline.toUpperCase(),
  backIntro: EVENT_CONTENT.hero.paragraph1,
  showPortraits: true,
  artistsHeading: 'LIVE MUSIC & COMEDY',
  artistNames: PUBLISHED_ARTISTS.map((a) => (a.alias ? `${a.title} — ${a.alias}` : a.title)),
  speakersHeading: 'SPEAKERS & CONVERSATIONS',
  speakerNames: PUBLISHED_SPEAKERS.map((s) => (s.alias ? `${s.title} (${s.alias})` : s.title)),

  websiteUrl: EVENT_CONTENT.brand.websiteUrl,
  ticketUrl: EVENT_CONTENT.tickets.checkoutUrl,
  qrCaption: 'SCAN FOR TICKETS',
  stallsNotice: EVENT_CONTENT.brand.stallsNotice,
  contactEmail: EVENT_CONTENT.brand.contactEmail,
  footerCopyright: EVENT_CONTENT.brand.copyright.replace(/\.$/, ''),

  includeBleed: false,
  showCropMarks: true,
  showSafeGuides: false,
};

export { mergeFlyerConfig, updateFlyerOverride } from './configMerge';
