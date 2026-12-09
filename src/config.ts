export type TicketPurchaseMode = 'internal' | 'external';

export interface AppConfig {
  artist_popup: boolean;
  speaker_popup: boolean;
  ticket_purchase: TicketPurchaseMode;
  billetto_api_proxy: boolean;
}

export const APP_CONFIG: AppConfig = {
  artist_popup: false,
  speaker_popup: false,
  ticket_purchase: 'external', // 'internal' | 'external'
  billetto_api_proxy: false, // set true only when hosted with the Node server.ts backend
};
