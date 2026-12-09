export interface Pillar {
  number: string;
  title: string;
  description: string;
  venueLabel: string;
  statusLabel: string;
  statusColorClass: string;
  badgeStyle: 'red' | 'white' | 'deep';
  flagPlacement: 'corner' | 'top';
  hoverBorder: 'red' | 'white';
}

export const PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'OPEN CONVERSATION',
    description:
      'Honest, respectful dialogue on personal liberty, public policy, and everyday freedoms—giving thoughtful speakers and curious minds room to connect.',
    venueLabel: 'OPEN FORUM // TALKS',
    statusLabel: 'OPEN FORUM',
    statusColorClass: 'text-brand-crimsonBright',
    badgeStyle: 'red',
    flagPlacement: 'corner',
    hoverBorder: 'red',
  },
  {
    number: '02',
    title: 'LIVE MUSIC & SOUND',
    description:
      'Original British rock, folk, acoustic sets, and uplifting live bands in our open-air arena—championing independent artists and great sound.',
    venueLabel: 'LIVE ARENA // MUSIC',
    statusLabel: 'ALL 3 DAYS',
    statusColorClass: 'text-white',
    badgeStyle: 'white',
    flagPlacement: 'top',
    hoverBorder: 'white',
  },
  {
    number: '03',
    title: 'BRITISH WIT & COMEDY',
    description:
      'Warm, fearless British satire and observational comedy that brings the crowd together through shared laughter and timeless good humour.',
    venueLabel: 'EVENING // COMEDY',
    statusLabel: 'GOOD HUMOUR',
    statusColorClass: 'text-brand-crimsonBright',
    badgeStyle: 'red',
    flagPlacement: 'corner',
    hoverBorder: 'red',
  },
  {
    number: '04',
    title: 'INDEPENDENT COMMUNITY',
    description:
      'Celebrating the spirit, hospitality, and resilience of local communities—supporting independent British farms, artisan food makers, and small presses.',
    venueLabel: 'VILLAGE: SOVEREIGN GUILD',
    statusLabel: 'LOCAL MAKERS',
    statusColorClass: 'text-emerald-400',
    badgeStyle: 'deep',
    flagPlacement: 'top',
    hoverBorder: 'red',
  },
];
