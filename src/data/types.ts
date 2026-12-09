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
}
