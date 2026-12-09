export type FlyerThemeId = 'website-royal' | 'print-white';
export type FlyerSideMode = 'double-sided' | 'front-only';

export interface FlyerPillar {
  title: string;
  description: string;
  accent: 'red' | 'white';
}

export interface FlyerConfig {
  theme: FlyerThemeId;
  sideMode: FlyerSideMode;

  // Front branding & hero
  logoScale: number; // percentage 75 - 125
  topBannerLeft: string;
  topBannerRight: string;
  heroLine1: string;
  heroLine2: string;
  heroLine3: string;
  tickerDates: string;
  tickerVenue: string;
  tickerTagline: string;
  heroIntro: string;

  // Front 4 pillars
  pillars: FlyerPillar[];

  // Front ticket & accommodation options
  earlyBirdTitle: string;
  earlyBirdPrice: string;
  earlyBirdDetails: string;
  dayTicketsTitle: string;
  dayTicketsPrice: string;
  dayTicketsDetails: string;
  glampingTitle: string;
  glampingPrice: string;
  glampingDetails: string;
  showGlampingPhoto: boolean;

  // Back manifesto & lineup
  backHeadlinePrefix: string;
  backHeadlineHighlight: string;
  backHeadlineSuffix: string;
  backHeadlineOutline: string;
  backIntro: string;
  showPortraits: boolean;
  artistsHeading: string;
  artistNames: string[];
  speakersHeading: string;
  speakerNames: string[];

  // Prominent website, QR & footer
  websiteUrl: string;
  ticketUrl: string;
  qrCaption: string;
  stallsNotice: string;
  contactEmail: string;
  footerCopyright: string;

  // Print production settings
  includeBleed: boolean;
  showCropMarks: boolean;
  showSafeGuides: boolean;
}
