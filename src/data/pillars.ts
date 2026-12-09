export type PillarIcon = 'talks' | 'music' | 'comedy' | 'festival';

export interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: PillarIcon;
  accent: 'red' | 'white';
}

export const PILLARS: Pillar[] = [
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
    description: 'Independent artists, original music and live bands across three days.',
    icon: 'music',
    accent: 'white',
  },
  {
    id: 'comedy-entertainment',
    title: 'COMEDY',
    description: 'British wit, fearless satire and plenty of laughter.',
    icon: 'comedy',
    accent: 'red',
  },
  {
    id: 'festival-life',
    title: 'FESTIVAL LIFE',
    description: 'Explore workshops, crafts, independent stalls and activities.',
    icon: 'festival',
    accent: 'white',
  },
];
