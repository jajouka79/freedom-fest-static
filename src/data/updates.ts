import { EVENT_CONTENT } from './eventContent';

export interface FestivalUpdate {
  id: string;
  text: string;
  shortText?: string;
  href?: string;
}

const CONTACT_EMAIL_UPPER = EVENT_CONTENT.brand.contactEmail.toUpperCase();

/**
 * Add, edit, or reorder festival notice bar updates here.
 * TopNoticeBar rotates through this list automatically.
 */
export const FESTIVAL_UPDATES: FestivalUpdate[] = [
  {
    id: 'arrival-details',
    text: 'LEICESTERSHIRE GROUNDS — ARRIVAL DETAILS SENT 48H BEFORE GATES',
    shortText: 'LEICESTERSHIRE GROUNDS (48H)',
  },
  {
    id: 'andrew-bridgen',
    text: 'JUST BOOKED ANDREW BRIDGEN',
    shortText: 'JUST BOOKED - ANDREW BRIDGEN',
    href: '#speakers',
  },
  {
    id: 'stall-inquiries',
    text: `WANT A STALL? EMAIL ${CONTACT_EMAIL_UPPER}`,
    shortText: `STALLS: ${CONTACT_EMAIL_UPPER}`,
    href: `mailto:${EVENT_CONTENT.brand.contactEmail}`,
  },
];
