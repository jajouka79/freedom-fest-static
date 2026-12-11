export type ProfileLinkPlatform =
  | 'website'
  | 'instagram'
  | 'facebook'
  | 'x'
  | 'youtube'
  | 'tiktok'
  | 'spotify'
  | 'apple-music'
  | 'amazon-music'
  | 'soundcloud'
  | 'distrokid'
  | 'bandcamp'
  | 'vimeo'
  | 'linkedin'
  | 'substack'
  | 'rumble'
  | 'bitchute'
  | 'odysee'
  | 'telegram'
  | 'podcast'
  | 'patreon'
  | 'buymeacoffee'
  | 'linktree'
  | 'other';

export interface ProfileLink {
  platform: ProfileLinkPlatform;
  label: string;
  url: string;
}

export interface ArtistDetailProfile {
  id: string;
  publish: boolean;
  kind: 'Artist' | 'Speaker';
  title: string;
  alias?: string;
  roleTag: string;
  category: 'Music' | 'Keynote & Debate' | 'Comedy';
  imageUrl: string;
  imageAlt: string;
  imagePositionClass?: string;
  imageFitClass?: string;
  shortDescription: string;
  extendedBio: string[];
  origin: string;
  sessionTitle: string;
  topics: string[];
  highlights: string[];
  scheduleLabel: string;
  statusLabel: string;
  promoCode?: string;
  promoQrUrl?: string;
  links?: ProfileLink[];
}
