import { EVENT_CONTENT } from './eventContent';

export interface ProtocolDocument {
  id: 'charter' | 'privacy' | 'media' | 'signal';
  kicker: string;
  title: string;
  sections: { heading: string; body: string }[];
}

export const PROTOCOL_DOCUMENTS: Record<ProtocolDocument['id'], ProtocolDocument> = {
  charter: {
    id: 'charter',
    kicker: 'COMMUNITY PRINCIPLES // LEICESTERSHIRE',
    title: 'COMMUNITY CHARTER',
    sections: [
      {
        heading: '01. Private Farmland & Welcoming Spirit',
        body: `Freedom Fest ${EVENT_CONTENT.brand.year} is hosted privately on scenic agricultural grounds in Leicestershire (${EVENT_CONTENT.dates.displayRange}). All guests share a commitment to peaceful assembly, mutual respect, and caring for the countryside.`,
      },
      {
        heading: '02. Free Expression & Open Dialogue',
        body: 'Musicians, speakers, and comedians perform free from corporate sponsorship mandates, fostering open discussion and creative freedom.',
      },
      {
        heading: '03. Supportive Stewards & Legal Observers',
        body: 'Friendly stewards and qualified legal observers are present throughout the festival to help every guest enjoy a smooth, safe, and memorable gathering.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    kicker: 'DATA MINIMISATION // GUEST RESPECT',
    title: 'PRIVACY NOTICE',
    sections: [
      {
        heading: '01. Minimal Guest Information',
        body: 'Booking details are used solely to issue entry passes and send arrival directions. We never sell or share attendee lists with third-party advertisers.',
      },
      {
        heading: '02. Flexible Payment Options',
        body: 'Onsite food vendors, craft makers, and independent bookstalls welcome standard cards, physical GBP cash, silver bullion, and Bitcoin Lightning.',
      },
      {
        heading: '03. Respectful Recording Policy',
        body: 'Community workshops and Q&A roundtables encourage candid conversation under Chatham House spirit where requested by moderators.',
      },
    ],
  },
  media: {
    id: 'media',
    kicker: 'PRESS & INDEPENDENT CREATORS',
    title: 'PRESS & MEDIA',
    sections: [
      {
        heading: '01. Independent Press Accreditation',
        body: 'Journalists, writers, documentary filmmakers, and community podcasters receive accreditation at the festival hospitality desk.',
      },
      {
        heading: '02. Clean Audio Feeds',
        body: 'Line-level live audio feeds and keynote recordings are shared onsite with accredited independent creators.',
      },
      {
        heading: '03. Interviews & Press Enquiries',
        body: `For press passes, speaker and artist interview requests, or high-resolution press photos, contact our team directly at ${EVENT_CONTENT.brand.contactEmail}.`,
      },
    ],
  },
  signal: {
    id: 'signal',
    kicker: 'PRE-EVENT UPDATES & ARRIVAL',
    title: 'EVENT UPDATES & SHUTTLES',
    sections: [
      {
        heading: '01. 48-Hour Arrival Dispatch',
        body: 'Exact gate what3words pin, Loughborough Station shuttle times, and weekend weather tips are sent 48 hours prior to opening.',
      },
      {
        heading: '02. Late-Night Set Announcements',
        body: 'Surprise acoustic sessions and schedule updates across the festival are shared first with registered guests.',
      },
    ],
  },
};
