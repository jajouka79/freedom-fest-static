export type FeatureBoxIcon = 'talks' | 'music' | 'comedy' | 'festival';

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
    description: 'Inspiring speakers, fresh perspectives and meaningful conversations.',
    icon: 'talks',
    accent: 'red',
  },
  {
    id: 'live-music',
    title: 'LIVE MUSIC',
    description: 'Independent artists, varied music, live bands.',
    icon: 'music',
    accent: 'white',
  },
  {
    id: 'comedy-entertainment',
    title: 'COMEDY',
    description: 'British wit, fearless satire, uncensored observations and plenty of laughter.',
    icon: 'comedy',
    accent: 'red',
  },
  {
    id: 'festival-life',
    title: 'FESTIVAL LIFE',
    description: 'Licensed bar, workshops, crafts, independent stalls & activities.',
    icon: 'festival',
    accent: 'white',
  },
];
