import express from 'express';
import type { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Interface for ticket data returned to the frontend
export interface PublicTicketTier {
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
  checkoutUrl: string;
  embedUrl: string;
}

interface CacheStore {
  data: PublicTicketTier[];
  timestamp: number;
  source: 'live' | 'cache' | 'fallback';
  expiresAt: number;
  hits: number;
  eventName?: string;
  eventUrl?: string;
}

function cleanUrl(input?: string): string {
  const trimmed = (input || '').trim();
  if (!trimmed || !trimmed.includes('.')) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

const TICKET_TAILOR_API_KEY = (process.env.TICKET_TAILOR_API_KEY || '').trim();
const TICKET_TAILOR_EVENT_ID = (process.env.TICKET_TAILOR_EVENT_ID || '').trim();
const TICKET_TAILOR_EVENT_URL =
  cleanUrl(process.env.TICKET_TAILOR_EVENT_URL) ||
  cleanUrl(process.env.VITE_TICKET_TAILOR_CHECKOUT_URL) ||
  'https://www.tickettailor.com/checkout/view-event/id/9647421/chk/c7a42ff9d02357d51c990fc6a1a3ee5a/';

// In-memory server cache
let ticketsCache: CacheStore | null = null;
const DEFAULT_TTL_MINUTES = parseInt(process.env.TICKETS_CACHE_TTL_MINUTES || '10', 10);
const CACHE_TTL_MS = Math.max(1, DEFAULT_TTL_MINUTES) * 60 * 1000;

async function fetchTicketTailorTickets(): Promise<{
  tiers: PublicTicketTier[];
  source: 'live' | 'fallback';
  eventName?: string;
  eventUrl?: string;
}> {
  // 1. First attempt: Official Ticket Tailor REST API v1 (HTTP Basic Auth with API key as username)
  if (TICKET_TAILOR_API_KEY) {
    try {
      const authHeader = `Basic ${Buffer.from(`${TICKET_TAILOR_API_KEY}:`).toString('base64')}`;
      const fetchTtJson = async (url: string): Promise<any | null> => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        try {
          const res = await fetch(url, {
            method: 'GET',
            headers: {
              Accept: 'application/json',
              Authorization: authHeader,
            },
            signal: controller.signal,
          });
          if (!res.ok) return null;
          return await res.json();
        } finally {
          clearTimeout(timeoutId);
        }
      };

      let eventObj: any = null;

      if (TICKET_TAILOR_EVENT_ID) {
        const apiEventId = TICKET_TAILOR_EVENT_ID.startsWith('ev_')
          ? TICKET_TAILOR_EVENT_ID
          : `ev_${TICKET_TAILOR_EVENT_ID}`;
        eventObj = await fetchTtJson(
          `https://api.tickettailor.com/v1/events/${encodeURIComponent(apiEventId)}`
        );
      }

      if (!eventObj) {
        const listPayload = await fetchTtJson('https://api.tickettailor.com/v1/events');
        const events: any[] = Array.isArray(listPayload?.data) ? listPayload.data : [];
        if (events.length > 0) {
          eventObj =
            (TICKET_TAILOR_EVENT_ID &&
              events.find((ev: any) => {
                const haystack = `${ev?.id || ''} ${ev?.url || ''} ${ev?.checkout_url || ''}`;
                return haystack.includes(TICKET_TAILOR_EVENT_ID);
              })) ||
            events.find((ev: any) => ev?.status === 'published') ||
            events[0];
        }
      }

      const ticketTypes: any[] = Array.isArray(eventObj?.ticket_types)
        ? eventObj.ticket_types.filter((tt: any) => tt?.status !== 'hidden')
        : [];

      const resolvedCheckoutUrl =
        cleanUrl(eventObj?.checkout_url || eventObj?.url) || TICKET_TAILOR_EVENT_URL;
      const currency = String(eventObj?.currency || 'GBP').toUpperCase();

      if (ticketTypes.length > 0) {
        const liveTiers: PublicTicketTier[] = ticketTypes.map((item: any) => {
          const rawPrice =
            typeof item.price === 'number'
              ? item.price
              : typeof item.price?.value === 'number'
              ? item.price.value
              : 0;
          const price = rawPrice / 100;
          const rawFee = typeof item.booking_fee === 'number' ? item.booking_fee : 0;
          const fee = rawFee > 0 ? rawFee / 100 : 0;
          const isSoldOut = item.status === 'sold_out' || item.quantity === 0;
          const rawName = String(item.name || 'FESTIVAL PASS').trim();

          return {
            id: String(item.id || rawName).toLowerCase().replace(/\s+/g, '-'),
            name: rawName.toUpperCase(),
            price,
            currency,
            fee: fee || undefined,
            available: !isSoldOut,
            remaining: typeof item.quantity === 'number' ? item.quantity : undefined,
            total: typeof item.quantity_total === 'number' ? item.quantity_total : undefined,
            description: item.description || '',
            badgeText: rawName.toLowerCase().includes('early')
              ? 'LIVE ON TICKET TAILOR // EARLY BIRD'
              : 'OFFICIAL TICKET TAILOR PASS',
            checkoutUrl: resolvedCheckoutUrl,
            embedUrl: resolvedCheckoutUrl,
          };
        });

        return {
          tiers: liveTiers,
          source: 'live',
          eventName: eventObj?.name || 'Freedom Fest',
          eventUrl: resolvedCheckoutUrl,
        };
      }
    } catch (err: any) {
      console.info('[Ticket Tailor API] Direct API fetch bypassed:', err?.message || err);
    }
  }

  // 2. Second attempt: Schema.org Event Offers from Public Ticket Tailor Event Page
  if (TICKET_TAILOR_EVENT_URL) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const pageRes = await fetch(TICKET_TAILOR_EVENT_URL, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; FreedomFestBot/1.0; +https://freedomfestleicester.co.uk)',
          Accept: 'text/html,application/xhtml+xml',
        },
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (pageRes.ok) {
        const html = await pageRes.text();
        const scriptMatches = html.match(/<script type=['"]application\/ld\+json['"]>([\s\S]*?)<\/script>/gi);

        if (scriptMatches) {
          for (const scriptTag of scriptMatches) {
            const jsonContent = scriptTag.replace(/<\/?script[^>]*>/gi, '').trim();
            try {
              const data = JSON.parse(jsonContent);
              if (data['@type'] === 'Event' && Array.isArray(data.offers) && data.offers.length > 0) {
                const liveOffers: PublicTicketTier[] = data.offers.map((offer: any, idx: number) => {
                  const isAvailable = offer.availability?.includes('InStock') ?? true;
                  const priceNum = parseFloat(offer.price || '0');
                  const rawName = String(offer.name || 'WEEKEND TICKET').trim();

                  return {
                    id: `tickettailor-${idx}`,
                    name: rawName.toUpperCase(),
                    price: priceNum,
                    currency: String(offer.priceCurrency || 'GBP').toUpperCase(),
                    available: isAvailable,
                    description:
                      offer.description && offer.description.trim().length > 0
                        ? offer.description
                        : 'Full weekend grounds entry, live arena sets, guest talks, and meadow camping.',
                    badgeText: rawName.toLowerCase().includes('early')
                      ? 'LIVE ON TICKET TAILOR // EARLY BIRD'
                      : 'OFFICIAL TICKET TAILOR PASS',
                    checkoutUrl: TICKET_TAILOR_EVENT_URL,
                    embedUrl: TICKET_TAILOR_EVENT_URL,
                  };
                });

                return {
                  tiers: liveOffers,
                  source: 'live',
                  eventName: data.name || 'Freedom Fest',
                  eventUrl: TICKET_TAILOR_EVENT_URL,
                };
              }
            } catch {
              // Ignore non-Event json-ld
            }
          }
        }
      }
    } catch (pageErr: any) {
      console.warn('[Ticket Tailor] Error reading public event page:', pageErr?.message || pageErr);
    }
  }

  // 3. Fallback: Default Early Bird Weekend ticket
  return {
    tiers: [
      {
        id: 'tickettailor-early-bird',
        name: 'EARLY BIRD WEEKEND TICKET',
        price: 64,
        currency: 'GBP',
        available: true,
        description: 'Full weekend festival grounds pass with meadow camping at the special early-bird rate.',
        badgeText: 'LIVE ON TICKET TAILOR // EARLY BIRD',
        checkoutUrl: TICKET_TAILOR_EVENT_URL,
        embedUrl: TICKET_TAILOR_EVENT_URL,
      },
    ],
    source: 'fallback',
    eventName: 'Freedom Fest',
    eventUrl: TICKET_TAILOR_EVENT_URL,
  };
}

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || '3000', 10);
  const isProduction = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '5mb' }));

  // 1. Live Cached Ticket Tailor Proxy Endpoint
  app.get('/api/tickettailor/tickets', async (_req: Request, res: Response) => {
    const now = Date.now();

    if (ticketsCache && now < ticketsCache.expiresAt) {
      ticketsCache.hits += 1;
      res.setHeader('X-Cache', 'HIT');
      res.setHeader('X-Cache-Hits', String(ticketsCache.hits));
      res.setHeader(
        'Cache-Control',
        `public, max-age=${Math.floor((ticketsCache.expiresAt - now) / 1000)}, stale-while-revalidate=600`
      );
      return res.json({
        success: true,
        source: 'cache',
        eventId: TICKET_TAILOR_EVENT_ID || null,
        eventUrl: ticketsCache.eventUrl || TICKET_TAILOR_EVENT_URL || null,
        cachedAt: new Date(ticketsCache.timestamp).toISOString(),
        expiresAt: new Date(ticketsCache.expiresAt).toISOString(),
        ttlSecondsRemaining: Math.floor((ticketsCache.expiresAt - now) / 1000),
        tiers: ticketsCache.data,
      });
    }

    const { tiers, source, eventName, eventUrl } = await fetchTicketTailorTickets();
    const expiresAt = now + CACHE_TTL_MS;

    ticketsCache = {
      data: tiers,
      timestamp: now,
      source,
      expiresAt,
      hits: 0,
      eventName,
      eventUrl,
    };

    res.setHeader('X-Cache', 'MISS');
    res.setHeader('Cache-Control', `public, max-age=${Math.floor(CACHE_TTL_MS / 1000)}, stale-while-revalidate=600`);
    return res.json({
      success: true,
      source,
      eventId: TICKET_TAILOR_EVENT_ID || null,
      eventUrl: eventUrl || TICKET_TAILOR_EVENT_URL || null,
      cachedAt: new Date(now).toISOString(),
      expiresAt: new Date(expiresAt).toISOString(),
      ttlSecondsRemaining: Math.floor(CACHE_TTL_MS / 1000),
      tiers,
    });
  });

  // 2. Cache status and diagnostics
  app.get('/api/tickettailor/status', (_req: Request, res: Response) => {
    const now = Date.now();
    return res.json({
      configured: Boolean(TICKET_TAILOR_API_KEY || TICKET_TAILOR_EVENT_URL),
      eventId: TICKET_TAILOR_EVENT_ID || null,
      eventUrl: ticketsCache?.eventUrl || TICKET_TAILOR_EVENT_URL || null,
      cacheTtlMinutes: DEFAULT_TTL_MINUTES,
      hasCachedData: Boolean(ticketsCache),
      cacheHits: ticketsCache?.hits ?? 0,
      cachedAt: ticketsCache ? new Date(ticketsCache.timestamp).toISOString() : null,
      expiresAt: ticketsCache ? new Date(ticketsCache.expiresAt).toISOString() : null,
      secondsUntilNextRefresh: ticketsCache ? Math.max(0, Math.floor((ticketsCache.expiresAt - now) / 1000)) : 0,
    });
  });

  // 3. Clear cache endpoint
  app.post('/api/tickettailor/clear-cache', (_req: Request, res: Response) => {
    ticketsCache = null;
    return res.json({
      success: true,
      message: 'Server ticket cache cleared successfully. Next request will fetch fresh data from Ticket Tailor.',
    });
  });

  // 4. Cached same-origin proxy strictly for the hardcoded festival logo image (used by A5 PDF export)
  const FESTIVAL_LOGO_URL =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCvqVu71m5UT8EBVtP-JBlKDgRGxcPznlObPUx76evjAc2p7qe9MfKRwJsqGExO7K3didJEt7DToyBWomj_49-bbcNjo5eNNOiTFB29e_V8FUyr_cmGQyi9Yh1B85vwylpPd-bi0CT7_qf77MU_CpCJj1JCsDyB6w4KNqz8OsMUfBid4x4q0pWvwOCQ9a_enblRtY0i7zulF8Cj5PprO2OquiDXtdDxtTAFbm2iPGX0jIeees2vu4V7';
  let cachedLogoAsset: { buffer: Buffer; contentType: string; fetchedAt: number } | null = null;
  const LOGO_CACHE_TTL_MS = 60 * 60 * 1000;

  app.get('/api/assets/logo', async (_req: Request, res: Response) => {
    try {
      const now = Date.now();
      if (cachedLogoAsset && now - cachedLogoAsset.fetchedAt < LOGO_CACHE_TTL_MS) {
        res.setHeader('Content-Type', cachedLogoAsset.contentType);
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.send(cachedLogoAsset.buffer);
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const upstream = await fetch(FESTIVAL_LOGO_URL, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!upstream.ok) {
        return res.status(502).json({ error: 'Unable to fetch logo asset' });
      }

      const arrayBuffer = await upstream.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const contentType = upstream.headers.get('content-type') || 'image/png';
      cachedLogoAsset = { buffer, contentType, fetchedAt: now };

      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.send(buffer);
    } catch (err) {
      console.warn('[Logo Asset Proxy] Failed to load logo:', err);
      return res.status(502).json({ error: 'Logo asset unavailable' });
    }
  });

  // 5. Dev-only Workspace Persistence for A5 Flyer Studio overrides (tracked in git)
  const FLYER_OVERRIDES_PATH = path.resolve(__dirname, 'src/flyer/flyerOverrides.json');
  const ALLOWED_FLYER_OVERRIDE_KEYS = new Set([
    'theme',
    'sideMode',
    'logoScale',
    'topBannerLeft',
    'topBannerRight',
    'heroLine1',
    'heroLine2',
    'heroLine3',
    'tickerDates',
    'tickerTagline',
    'featureBoxes',
    'earlyBirdTitle',
    'earlyBirdPrice',
    'earlyBirdDetails',
    'dayTicketsTitle',
    'dayTicketsPrice',
    'dayTicketsDetails',
    'glampingTitle',
    'glampingPrice',
    'glampingDetails',
    'showGlampingPhoto',
    'backAnniversaryBadge',
    'backHeadlinePrefix',
    'backHeadlineHighlight',
    'backHeadlineSuffix',
    'backHeadlineOutline',
    'backIntro',
    'showPortraits',
    'artistsHeading',
    'artistCards',
    'artistNames',
    'speakersHeading',
    'speakerCards',
    'speakerNames',
    'showSundayPrayers',
    'sundayPrayersIcon',
    'sundayPrayersTitle',
    'sundayPrayersText',
    'websiteUrl',
    'ticketUrl',
    'qrCaption',
    'stallsNotice',
    'contactEmail',
    'footerCopyright',
    'includeBleed',
    'showCropMarks',
    'showSafeGuides',
  ]);

  const sanitizeFlyerOverridesPayload = (input: unknown): Record<string, unknown> | null => {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return null;
    }
    const clean: Record<string, unknown> = {};
    for (const key of ALLOWED_FLYER_OVERRIDE_KEYS) {
      if (Object.prototype.hasOwnProperty.call(input, key)) {
        const val = (input as Record<string, unknown>)[key];
        if (val !== undefined) {
          clean[key] = val;
        }
      }
    }
    return clean;
  };

  app.get('/api/flyer/overrides', async (_req: Request, res: Response) => {
    if (isProduction) {
      return res.json({ overrides: null, source: 'static' });
    }
    try {
      const raw = await fs.readFile(FLYER_OVERRIDES_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      const clean = sanitizeFlyerOverridesPayload(parsed) ?? {};
      res.setHeader('Cache-Control', 'no-store');
      return res.json({ overrides: clean, source: 'file' });
    } catch (err: any) {
      if (err?.code === 'ENOENT') {
        return res.json({ overrides: {}, source: 'file' });
      }
      console.warn('[Flyer Overrides] Failed to read file:', err);
      return res.status(500).json({ error: 'Unable to read flyer overrides' });
    }
  });

  app.put('/api/flyer/overrides', async (req: Request, res: Response) => {
    if (isProduction) {
      return res.status(403).json({ error: 'Workspace file persistence is only available in development mode' });
    }
    const clean = sanitizeFlyerOverridesPayload(req.body);
    if (!clean) {
      return res.status(400).json({ error: 'Invalid flyer overrides payload' });
    }
    try {
      const serialized = `${JSON.stringify(clean, null, 2)}\n`;
      await fs.writeFile(FLYER_OVERRIDES_PATH, serialized, 'utf8');
      return res.json({ ok: true, overrides: clean });
    } catch (err) {
      console.error('[Flyer Overrides] Failed to write file:', err);
      return res.status(500).json({ error: 'Unable to write flyer overrides' });
    }
  });

  // Health check endpoint for Google Cloud Run
  app.get('/healthz', (_req: Request, res: Response) => {
    res.status(200).send('OK');
  });

  // Frontend mounting: Vite middleware in dev, dist in production
  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Freedom Fest Server] Running on http://0.0.0.0:${PORT}`);
    console.log(
      `[Freedom Fest Server] Ticketing provider: Ticket Tailor${
        TICKET_TAILOR_EVENT_ID ? ` (Event ${TICKET_TAILOR_EVENT_ID})` : ''
      }`
    );
  });
}

startServer().catch((err) => {
  console.error('[Freedom Fest Server] Failed to start:', err);
  process.exit(1);
});
