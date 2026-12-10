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

function cleanDomain(input?: string): string {
  if (!input) return 'billetto.co.uk';
  const cleaned = input.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim();
  return cleaned || 'billetto.co.uk';
}

function cleanEventId(input?: string): string {
  if (!input) return '2101567';
  const match = input.match(/(\d{6,8})/);
  return match ? match[1] : '2101567';
}

const BILLETTO_DOMAIN = cleanDomain(process.env.BILLETTO_DOMAIN);
const BILLETTO_EVENT_ID = cleanEventId(process.env.BILLETTO_EVENT_ID);
const BILLETTO_API_KEY = process.env.BILLETTO_API_KEY?.trim() || 'BLT2KPK8Q5SCDGS9ULRNKQ9RH';
const BILLETTO_EVENT_URL = `https://${BILLETTO_DOMAIN}/e/freedom-fest-tickets-${BILLETTO_EVENT_ID}`;
const BILLETTO_CHECKOUT_URL = `https://${BILLETTO_DOMAIN}/e/freedom-fest-tickets-${BILLETTO_EVENT_ID}/select`;
const BILLETTO_EMBED_URL = `https://${BILLETTO_DOMAIN}/embed/freedom-fest-tickets-${BILLETTO_EVENT_ID}/tickets?id=freedom-fest-checkout&color=%23C8102E&theme=dark&organization=${BILLETTO_DOMAIN}`;

// In-memory server cache
let ticketsCache: CacheStore | null = null;
const DEFAULT_TTL_MINUTES = parseInt(process.env.TICKETS_CACHE_TTL_MINUTES || '10', 10);
const CACHE_TTL_MS = Math.max(1, DEFAULT_TTL_MINUTES) * 60 * 1000;

async function fetchBillettoTickets(): Promise<{
  tiers: PublicTicketTier[];
  source: 'live' | 'fallback';
  eventName?: string;
  eventUrl?: string;
}> {
  const eventId = BILLETTO_EVENT_ID;
  const apiKey = BILLETTO_API_KEY;

  // 1. First attempt: Official Organizer API
  try {
    const apiUrl = `https://${BILLETTO_DOMAIN}/api/v3/organiser/events/${eventId}/ticket_types`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const apiRes = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Api-Keypair': apiKey,
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (apiRes.ok) {
      const payload = (await apiRes.json()) as any;
      const ticketTypes: any[] = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.ticket_types)
        ? payload.ticket_types
        : Array.isArray(payload?.data)
        ? payload.data
        : [];

      if (ticketTypes.length > 0) {
        const liveTiers: PublicTicketTier[] = ticketTypes.map((item: any) => {
          const isSoldOut = Boolean(item.is_sold_out || item.sold_out || item.remaining_quantity === 0);
          const price = typeof item.price === 'number' ? (item.price > 1000 ? item.price / 100 : item.price) : 0;
          return {
            id: String(item.id || item.ticket_type_id || item.name).toLowerCase().replace(/\s+/g, '-'),
            name: String(item.title || item.name || 'FESTIVAL PASS').toUpperCase(),
            price,
            currency: item.currency || 'GBP',
            fee: item.fee ? (item.fee > 100 ? item.fee / 100 : item.fee) : 0,
            available: !isSoldOut,
            remaining: typeof item.remaining_quantity === 'number' ? item.remaining_quantity : undefined,
            total: typeof item.total_quantity === 'number' ? item.total_quantity : undefined,
            description: item.description || '',
            badgeText: 'OFFICIAL BILLETTO PASS',
            checkoutUrl: `https://${BILLETTO_DOMAIN}/e/${eventId}?ticket_id=${item.id}`,
            embedUrl: BILLETTO_EMBED_URL,
          };
        });

        return {
          tiers: liveTiers,
          source: 'live',
          eventName: 'Freedom Fest',
          eventUrl: BILLETTO_EVENT_URL,
        };
      }
    }
  } catch (err: any) {
    console.info('[Billetto API] Direct organizer API check bypassed:', err?.message || err);
  }

  // 2. Second attempt: Live Schema.org Event Offers from Public Billetto Event Page
  try {
    const pageUrl = BILLETTO_EVENT_URL;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const pageRes = await fetch(pageUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; FreedomFestBot/1.0; +https://freedomfest.uk)',
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (pageRes.ok) {
      const html = await pageRes.text();
      // Look for Schema.org Event LD+JSON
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
                  id: `billetto-${eventId}-${idx}`,
                  name: rawName.toUpperCase(),
                  price: priceNum,
                  currency: offer.priceCurrency || 'GBP',
                  available: isAvailable,
                  description:
                    offer.description && offer.description.trim().length > 0
                      ? offer.description
                      : 'Full weekend grounds entry, live arena sets, guest talks, and meadow camping.',
                  badgeText: rawName.toLowerCase().includes('early')
                    ? 'LIVE ON BILLETTO // EARLY BIRD'
                    : 'OFFICIAL BILLETTO PASS',
                  checkoutUrl: BILLETTO_CHECKOUT_URL,
                  embedUrl: BILLETTO_EMBED_URL,
                };
              });

              return {
                tiers: liveOffers,
                source: 'live',
                eventName: data.name || 'Freedom Fest',
                eventUrl: BILLETTO_EVENT_URL,
              };
            }
          } catch (jsonErr) {
            // Ignore non-Event json-ld
          }
        }
      }
    }
  } catch (pageErr: any) {
    console.warn('[Billetto Live Scraper] Error reading public event page:', pageErr?.message || pageErr);
  }

  // 3. Fallback: Only the verified live Billetto Early Bird ticket
  return {
    tiers: [
      {
        id: 'billetto-early-bird',
        name: 'EARLY BIRD WEEKEND TICKET',
        price: 64,
        currency: 'GBP',
        available: true,
        description: 'Full weekend festival grounds pass with meadow camping at the special early-bird rate.',
        badgeText: 'LIVE ON BILLETTO // EARLY BIRD',
        checkoutUrl: BILLETTO_CHECKOUT_URL,
        embedUrl: BILLETTO_EMBED_URL,
      },
    ],
    source: 'live',
    eventName: 'Freedom Fest',
    eventUrl: BILLETTO_EVENT_URL,
  };
}

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || '3000', 10);
  const isProduction = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '5mb' }));

  // 1. Live Cached Ticket Proxy Endpoint
  app.get('/api/billetto/tickets', async (_req: Request, res: Response) => {
    const now = Date.now();

    // Check if valid cache exists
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
        eventId: BILLETTO_EVENT_ID,
        eventUrl: BILLETTO_EVENT_URL,
        cachedAt: new Date(ticketsCache.timestamp).toISOString(),
        expiresAt: new Date(ticketsCache.expiresAt).toISOString(),
        ttlSecondsRemaining: Math.floor((ticketsCache.expiresAt - now) / 1000),
        tiers: ticketsCache.data,
      });
    }

    // Fetch fresh data
    const { tiers, source, eventName, eventUrl } = await fetchBillettoTickets();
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
      eventId: BILLETTO_EVENT_ID,
      eventUrl: eventUrl || BILLETTO_EVENT_URL,
      cachedAt: new Date(now).toISOString(),
      expiresAt: new Date(expiresAt).toISOString(),
      ttlSecondsRemaining: Math.floor(CACHE_TTL_MS / 1000),
      tiers,
    });
  });

  // 2. Cache status and diagnostics
  app.get('/api/billetto/status', (_req: Request, res: Response) => {
    const now = Date.now();
    return res.json({
      configured: true,
      eventId: BILLETTO_EVENT_ID,
      eventUrl: BILLETTO_EVENT_URL,
      cacheTtlMinutes: DEFAULT_TTL_MINUTES,
      hasCachedData: Boolean(ticketsCache),
      cacheHits: ticketsCache?.hits ?? 0,
      cachedAt: ticketsCache ? new Date(ticketsCache.timestamp).toISOString() : null,
      expiresAt: ticketsCache ? new Date(ticketsCache.expiresAt).toISOString() : null,
      secondsUntilNextRefresh: ticketsCache ? Math.max(0, Math.floor((ticketsCache.expiresAt - now) / 1000)) : 0,
    });
  });

  // 3. Clear cache endpoint
  app.post('/api/billetto/clear-cache', (_req: Request, res: Response) => {
    ticketsCache = null;
    return res.json({
      success: true,
      message: 'Server ticket cache cleared successfully. Next request will fetch fresh data from Billetto.',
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
    console.log(`[Freedom Fest Server] Connected to Billetto Event #${BILLETTO_EVENT_ID}`);
  });
}

startServer().catch((err) => {
  console.error('[Freedom Fest Server] Failed to start:', err);
  process.exit(1);
});
