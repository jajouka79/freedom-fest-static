export interface LogisticsCardItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  accent: 'red' | 'white';
}

export const LOGISTICS_CARDS: LogisticsCardItem[] = [
  {
    id: 'coord',
    icon: 'lock_clock',
    title: 'ARRIVAL DETAILS',
    description:
      'Exact gate directions, what3words pin, and digital entry passes are sent to ticket holders 48 hours before gates open.',
    accent: 'red',
  },
  {
    id: 'camping',
    icon: 'camping',
    title: 'MEADOW CAMPING INCLUDED',
    description:
      'Every weekend pass includes tent pitch space in the open meadow, with free on-site parking, clean toilets, and bottled water available over the weekend.',
    accent: 'white',
  },
  {
    id: 'defence',
    icon: 'shield',
    title: 'PEACEFUL ASSEMBLY',
    description:
      'Hosted privately on dedicated farmland with friendly stewards and legal observers ensuring a safe, welcoming festival.',
    accent: 'red',
  },
  {
    id: 'trade',
    icon: 'currency_pound',
    title: 'FLEXIBLE LOCAL TRADE',
    description:
      'Food stalls, craft drinks, and independent bookshop tents welcoming cards, physical cash, silver, and Bitcoin.',
    accent: 'white',
  },
];
