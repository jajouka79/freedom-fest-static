import { useEffect, useState } from 'react';
import { RefreshCw, Ticket, Check, Sparkles, ExternalLink } from 'lucide-react';
import { APP_CONFIG } from '../config';

interface TicketsSectionProps {
  onOpenCheckout: (embedUrl: string, ticketName?: string) => void;
}

export interface BillettoTicketItem {
  id: string;
  name: string;
  price: number;
  currency: string;
  fee?: number;
  available: boolean;
  remaining?: number;
  total?: number;
  description?: string;
  badgeText?: string;
  checkoutUrl?: string;
  embedUrl?: string;
}

const DEFAULT_BILLETTO_EMBED_URL =
  'https://billetto.co.uk/embed/freedom-fest-tickets-2101567/tickets?id=freedom-fest-checkout&color=%23C8102E&theme=dark&organization=billetto.co.uk';
const DEFAULT_BILLETTO_CHECKOUT_URL =
  'https://billetto.co.uk/e/freedom-fest-tickets-2101567/select';

const FALLBACK_BILLETTO_TICKETS: BillettoTicketItem[] = [
  {
    id: 'billetto-early-bird',
    name: 'EARLY BIRD WEEKEND TICKET',
    price: 64,
    currency: 'GBP',
    available: true,
    description:
      'Full weekend festival grounds pass with meadow camping at the special early-bird rate.',
    badgeText: 'LIVE ON BILLETTO // EARLY BIRD',
    checkoutUrl: 'https://billetto.co.uk/e/freedom-fest-tickets-2101567/select',
    embedUrl: DEFAULT_BILLETTO_EMBED_URL,
  },
];

interface ApiResponse {
  success: boolean;
  source: 'live' | 'cache' | 'fallback';
  cachedAt?: string;
  expiresAt?: string;
  ttlSecondsRemaining?: number;
  tiers: BillettoTicketItem[];
}

const LEGACY_LOCAL_STORAGE_KEY = 'freedom_fest_tickets_cache';
const LOCAL_STORAGE_KEY = 'freedom_fest_tickets_cache_v2';
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes client cache

// Default perk highlights by tier keyword if Billetto description is minimal
function getTierPerks(name: string, description?: string): string[] {
  if (description && description.includes('\n')) {
    return description.split('\n').filter((l) => l.trim().length > 0).slice(0, 5);
  }
  const n = name.toLowerCase();
  if (n.includes('day')) {
    return [
      'Open Forum guest speaker talks',
      'Live rock arena & acoustic sets',
      'Sovereign Guild village & craft makers',
    ];
  }
  if (n.includes('vip') || n.includes('sovereign')) {
    return [
      'Meadow campsite pitch & paddock parking',
      'Backstage speaker hospitality lounge',
      'Exclusive festival banquet & acoustic showcase',
    ];
  }
  return [
    'Meadow campsite pitch included',
    'Access to all speaker panels & live bands',
  ];
}

export function TicketsSection({ onOpenCheckout }: TicketsSectionProps) {
  const [tickets, setTickets] = useState<BillettoTicketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [source, setSource] = useState<'live' | 'cache' | 'client-cache' | 'fallback'>('fallback');
  const [lastRefreshed, setLastRefreshed] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function fetchTickets(forceRefresh = false) {
    try {
      localStorage.removeItem(LEGACY_LOCAL_STORAGE_KEY);
    } catch {
      // Ignore storage cleanup errors
    }

    if (forceRefresh) {
      setRefreshing(true);
      try {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        await fetch('/api/billetto/clear-cache', { method: 'POST' });
      } catch (err) {
        console.warn('Could not clear server cache:', err);
      }
    } else {
      // 1. Check client-side localStorage cache (0 network requests)
      try {
        const rawLocal = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (rawLocal) {
          const parsed = JSON.parse(rawLocal);
          const age = Date.now() - (parsed.timestamp || 0);
          if (age < CLIENT_CACHE_TTL_MS && Array.isArray(parsed.tiers) && parsed.tiers.length > 0) {
            setTickets(parsed.tiers);
            setSource('client-cache');
            setLastRefreshed(new Date(parsed.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Client cache read failed:', err);
      }
    }

    // 2. Fetch from our server Billetto proxy
    try {
      setLoading(true);
      const res = await fetch('/api/billetto/tickets');
      if (!res.ok) {
        setTickets(FALLBACK_BILLETTO_TICKETS);
        setSource('fallback');
        setStatusMessage('Official Billetto tickets ready');
        return;
      }
      const data: ApiResponse = await res.json();

      if (data && Array.isArray(data.tiers) && data.tiers.length > 0) {
        setTickets(data.tiers);
        setSource(data.source === 'live' ? 'live' : data.source === 'cache' ? 'cache' : 'fallback');
        const now = new Date();
        setLastRefreshed(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

        if (data.source === 'live') {
          setStatusMessage('Directly synced from Billetto API');
        } else if (data.source === 'cache') {
          setStatusMessage('Cached from Billetto (0 external API calls)');
        } else {
          setStatusMessage('Official Billetto tickets ready');
        }

        // Cache in browser
        try {
          localStorage.setItem(
            LOCAL_STORAGE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              tiers: data.tiers,
            })
          );
        } catch {
          // Ignore storage quota errors
        }
      } else {
        setTickets(FALLBACK_BILLETTO_TICKETS);
        setSource('fallback');
      }
    } catch {
      setTickets(FALLBACK_BILLETTO_TICKETS);
      setSource('fallback');
      setStatusMessage('Official Billetto tickets ready');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchTickets();
  }, []);

  const getExternalCheckoutUrl = (t: BillettoTicketItem): string => {
    if (t.checkoutUrl) return t.checkoutUrl;
    if (t.embedUrl && t.embedUrl.includes('/embed/')) {
      return t.embedUrl
        .replace('/embed/', '/e/')
        .replace(/\/tickets.*$/, '/select');
    }
    return DEFAULT_BILLETTO_CHECKOUT_URL;
  };

  const handleCheckoutClick = (t: BillettoTicketItem) => {
    const resolvedEmbedUrl =
      t.embedUrl ||
      (t.checkoutUrl && t.checkoutUrl.includes('/e/freedom-fest-tickets-')
        ? `${t.checkoutUrl
            .replace('/e/', '/embed/')
            .replace(/\/select.*$/, '/tickets')}?id=freedom-fest-checkout&color=%23C8102E&theme=dark&organization=billetto.co.uk`
        : DEFAULT_BILLETTO_EMBED_URL);

    onOpenCheckout(resolvedEmbedUrl, t.name);
  };

  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalDeep via-brand-royalMid to-brand-deepBlue border-t-4 border-white relative"
      data-purpose="ticketing-matrix"
      id="tickets"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            <div className="inline-block bg-brand-red text-white text-xs font-headline font-black tracking-widest px-4 py-1 uppercase border border-white">
              FESTIVAL PASSES
            </div>

            {/* Billetto Live Sync Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-mono font-bold tracking-wider uppercase border bg-emerald-950/60 border-emerald-500/60 text-emerald-300">
              <span
                className={`w-2 h-2 rounded-full bg-emerald-400 ${
                  source === 'live' ? 'animate-ping' : ''
                }`}
              ></span>
              <span>
                {source === 'live'
                  ? 'BILLETTO LIVE'
                  : source === 'cache'
                  ? 'BILLETTO CACHED (SERVER)'
                  : source === 'client-cache'
                  ? 'BILLETTO CACHED (BROWSER)'
                  : 'OFFICIAL BILLETTO TICKETS'}
              </span>
              {lastRefreshed && (
                <span className="text-slate-400 font-normal">· {lastRefreshed}</span>
              )}
            </div>

            {/* Manual Refresh Button */}
            <button
              type="button"
              onClick={() => fetchTickets(true)}
              disabled={refreshing || loading}
              title="Refresh tickets from Billetto"
              className="inline-flex items-center gap-1 bg-brand-deepBlue hover:bg-white hover:text-brand-navy border border-brand-borderMuted px-2.5 py-1 text-[10px] font-mono text-slate-300 uppercase tracking-widest transition cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
              <span>REFRESH</span>
            </button>
          </div>

          <h2 className="font-headline text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
            BUY YOUR TICKETS
          </h2>
          <p className="font-body text-sm sm:text-base text-slate-200 mt-3 font-medium">
            Live tickets fetched from Billetto UK. Every pass includes grounds entry, guest talks,
            live music arenas, and Sovereign Guild village access.
          </p>

        </div>

        {/* Loading Spinner */}
        {loading && tickets.length === 0 ? (
          <div className="py-20 text-center">
            <div className="inline-block w-8 h-8 border-4 border-white/20 border-t-brand-crimsonBright rounded-full animate-spin mb-4"></div>
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Querying Billetto pass availability...
            </p>
          </div>
        ) : (
          <div
            className={`grid gap-8 items-stretch ${
              tickets.length === 1
                ? 'max-w-xl mx-auto grid-cols-1'
                : tickets.length === 2
                ? 'max-w-4xl mx-auto grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {tickets.map((ticket, index) => {
              const isFeatured =
                ticket.name.toLowerCase().includes('weekend') ||
                ticket.name.toLowerCase().includes('rebel') ||
                index === 1;
              const perks = getTierPerks(ticket.name, ticket.description);
              const isSoldOut = !ticket.available;

              if (isFeatured) {
                return (
                  <div
                    key={ticket.id}
                    className="bg-brand-navy border-4 border-brand-red p-8 flex flex-col justify-between relative shadow-[0_0_40px_rgba(200,16,46,0.4)] transform lg:-translate-y-3"
                  >
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white text-xs font-headline font-black tracking-widest uppercase px-4 py-1 border-2 border-white shadow-md whitespace-nowrap flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{ticket.badgeText || 'MOST POPULAR // REBEL CHOICE'}</span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-headline text-xs text-brand-crimsonBright font-black tracking-widest uppercase">
                          PASS 0{index + 1} // OFFICIAL BILLETTO
                        </span>
                        {ticket.remaining && ticket.remaining <= 100 && (
                          <span className="text-[10px] font-mono bg-brand-red/30 border border-brand-red text-white px-2 py-0.5 font-bold uppercase">
                            {ticket.remaining} LEFT
                          </span>
                        )}
                      </div>

                      <h3 className="font-headline text-3xl font-black text-white mt-1 uppercase">
                        {ticket.name}
                      </h3>

                      <div className="my-6 tabular-nums">
                        <span className="font-headline text-6xl text-brand-crimsonBright font-black">
                          £{ticket.price}
                        </span>
                        <span className="font-mono text-xs text-slate-300">
                          {' '}
                          / {ticket.currency || 'GBP'}
                        </span>
                        {ticket.fee ? (
                          <span className="block font-mono text-[10px] text-slate-400 mt-1">
                            + £{ticket.fee} booking fee
                          </span>
                        ) : null}
                      </div>

                      <ul className="font-body text-xs text-slate-100 space-y-3 mb-8">
                        {perks.map((perk) => (
                          <li key={perk} className="flex items-start space-x-2">
                            <Check className="w-4 h-4 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {!isSoldOut && APP_CONFIG.ticket_purchase === 'external' ? (
                      <a
                        href={getExternalCheckoutUrl(ticket)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center py-4 font-headline font-black text-base uppercase tracking-widest transition shadow-lg border-2 border-white flex items-center justify-center gap-2 cursor-pointer bg-brand-red hover:bg-brand-crimsonBright text-white shadow-[0_0_20px_rgba(200,16,46,0.6)]"
                      >
                        <Ticket className="w-4 h-4" />
                        <span>BUY TICKET NOW</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled={isSoldOut}
                        onClick={() => handleCheckoutClick(ticket)}
                        className={`w-full text-center py-4 font-headline font-black text-base uppercase tracking-widest transition shadow-lg border-2 border-white flex items-center justify-center gap-2 cursor-pointer ${
                          isSoldOut
                            ? 'bg-slate-700 text-slate-400 border-slate-600 cursor-not-allowed'
                            : 'bg-brand-red hover:bg-brand-crimsonBright text-white shadow-[0_0_20px_rgba(200,16,46,0.6)]'
                        }`}
                      >
                        <Ticket className="w-4 h-4" />
                        <span>{isSoldOut ? 'SOLD OUT' : 'BUY TICKET NOW'}</span>
                      </button>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={ticket.id}
                  className="bg-brand-navy border-4 border-brand-borderMuted p-8 flex flex-col justify-between hover:border-white transition shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline text-xs font-black tracking-widest uppercase text-slate-300">
                        PASS 0{index + 1} // OFFICIAL
                      </span>
                      {ticket.remaining && ticket.remaining <= 50 && (
                        <span className="text-[10px] font-mono bg-amber-500/20 border border-amber-500 text-amber-300 px-2 py-0.5 font-bold uppercase">
                          {ticket.remaining} LEFT
                        </span>
                      )}
                    </div>

                    <h3 className="font-headline text-3xl font-black text-white mt-1 uppercase">
                      {ticket.name}
                    </h3>

                    <div className="my-6 tabular-nums">
                      <span className="font-headline text-6xl text-white font-black">
                        £{ticket.price}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {' '}
                        / {ticket.currency || 'GBP'}
                      </span>
                      {ticket.fee ? (
                        <span className="block font-mono text-[10px] text-slate-400 mt-1">
                          + £{ticket.fee} booking fee
                        </span>
                      ) : null}
                    </div>

                    <ul className="font-body text-xs text-slate-200 space-y-3 mb-8">
                      {perks.map((perk) => (
                        <li key={perk} className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {!isSoldOut && APP_CONFIG.ticket_purchase === 'external' ? (
                    <a
                      href={getExternalCheckoutUrl(ticket)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center py-4 border-2 font-headline font-black text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 cursor-pointer bg-brand-deepBlue hover:bg-white hover:text-brand-navy border-brand-borderMuted text-white"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>BUY TICKET NOW</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled={isSoldOut}
                      onClick={() => handleCheckoutClick(ticket)}
                      className={`w-full text-center py-4 border-2 font-headline font-black text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 cursor-pointer ${
                        isSoldOut
                          ? 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed'
                          : 'bg-brand-deepBlue hover:bg-white hover:text-brand-navy border-brand-borderMuted text-white'
                      }`}
                    >
                      <Ticket className="w-4 h-4" />
                      <span>{isSoldOut ? 'SOLD OUT' : 'BUY TICKET NOW'}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Billetto Guarantee Footer */}
        <div className="mt-12 text-center text-xs font-mono text-slate-400 flex flex-wrap items-center justify-center gap-4 border-t border-brand-borderMuted/40 pt-6">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Official Ticketing Partner: Billetto UK
          </span>
          <span>·</span>
          <span>Instant PDF Barcode Delivery</span>
          <span>·</span>
          <span>Zero Server Overload (10-Min Edge Cache)</span>
        </div>
      </div>
    </section>
  );
}
