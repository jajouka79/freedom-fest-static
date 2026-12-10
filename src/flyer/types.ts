export type FlyerThemeId = 'website-royal' | 'print-white';
export type FlyerSideMode = 'double-sided' | 'front-only';

export type FlyerFeatureIcon = 'mic' | 'music' | 'laugh' | 'tent';
export type FlyerCrossStyle =
  | 'st-james'
  | 'gothic'
  | 'minimal'
  | 'crown'
  | 'radiant'
  | 'celtic'
  | 'stencil';

export interface FlyerFeatureBox {
  title: string;
  description: string;
  accent: 'red' | 'white';
  icon?: FlyerFeatureIcon;
}

export interface FlyerRosterCard {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  imageFitClass?: string;
  imagePositionClass?: string;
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
  tickerTagline: string;

  // Front 4 feature boxes
  featureBoxes: FlyerFeatureBox[];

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
  backAnniversaryBadge: string;
  backHeadlinePrefix: string;
  backHeadlineHighlight: string;
  backHeadlineSuffix: string;
  backHeadlineOutline: string;
  backIntro: string;
  showPortraits: boolean;
  artistsHeading: string;
  artistCards: FlyerRosterCard[];
  artistNames: string[];
  speakersHeading: string;
  speakerCards: FlyerRosterCard[];
  speakerNames: string[];
  showSundayPrayers: boolean;
  sundayPrayersIcon: FlyerCrossStyle;
  sundayPrayersTitle: string;
  sundayPrayersText: string;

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
