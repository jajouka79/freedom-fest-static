export type FeatureBoxIcon = 'talks' | 'music' | 'festival';

export interface FeatureBox {
  id: string;
  title: string;
  description: string;
  icon: FeatureBoxIcon;
  accent: 'red' | 'white';
}

export const FEATURE_BOXES: FeatureBox[] = [
  {
    id: 'talks-discussion',
    title: 'TALKS & DISCUSSION',
    description: 'Inspiring speakers, free speech advocates, Q&A, panel conversations.',
    icon: 'talks',
    accent: 'red',
  },
  {
    id: 'live-music',
    title: 'LIVE MUSIC',
    description: 'Independent artists, singers, live bands. Varied music covering different styles',
    icon: 'music',
    accent: 'white',
  },
  {
    id: 'festival-life',
    title: 'FESTIVAL CAMPING',
    description: 'Licensed bar, workshops, crafts, independent stalls & activities.',
    icon: 'festival',
    accent: 'red',
  },
];
