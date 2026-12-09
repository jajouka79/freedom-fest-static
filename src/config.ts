export type TicketPurchaseMode = 'internal' | 'external';

export interface AppConfig {
  artist_popup: boolean;
  speaker_popup: boolean;
  ticket_purchase: TicketPurchaseMode;
}

export const APP_CONFIG: AppConfig = {
  artist_popup: false,
  speaker_popup: false,
  ticket_purchase: 'external', // 'internal' | 'external'
};
