import { Ticket, Check, Sparkles, ExternalLink, Tent } from 'lucide-react';
import glampingBellTentsImg from '../assets/images/glamping_bell_tents_1796793436990.jpg';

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
  checkoutUrl: string;
}

const DEFAULT_BILLETTO_CHECKOUT_URL =
  'https://billetto.co.uk/e/freedom-fest-tickets-2101567/select';

const BILLETTO_TICKETS: BillettoTicketItem[] = [
  {
    id: 'billetto-early-bird',
    name: 'EARLY BIRD WEEKEND TICKET',
    price: 64,
    currency: 'GBP',
    available: true,
    description:
      'Full weekend festival grounds pass with meadow camping at the special early-bird rate.',
    badgeText: 'LIVE ON BILLETTO // EARLY BIRD',
    checkoutUrl: DEFAULT_BILLETTO_CHECKOUT_URL,
  },
];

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
    'Full 3-day festival entry (30 July – 1 August 2027)',
    'All talks, workshops, live music & comedy stages',
    'Weekend meadow camping & free on-site parking',
    'Licensed bar, independent stalls & festival activities',
  ];
}

export function TicketsSection() {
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
          </div>

          <h2 className="font-headline text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
            BUY YOUR TICKETS
          </h2>
          <p className="font-body text-sm sm:text-base text-slate-200 mt-3 font-medium">
            Official tickets available via Billetto UK. Every pass includes grounds entry, guest
            talks, live music arenas, and Sovereign Guild village access.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {BILLETTO_TICKETS.map((ticket, index) => {
            const isFeatured =
              ticket.name.toLowerCase().includes('weekend') ||
              ticket.name.toLowerCase().includes('rebel') ||
              index === 1;
            const perks = getTierPerks(ticket.name, ticket.description);
            const isSoldOut = !ticket.available;
            const checkoutHref = ticket.checkoutUrl || DEFAULT_BILLETTO_CHECKOUT_URL;

            if (isFeatured) {
              return (
                <div
                  key={ticket.id}
                  className="bg-brand-navy border-4 border-brand-red p-8 flex flex-col justify-between relative shadow-[0_0_40px_rgba(200,16,46,0.4)]"
                >
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white text-xs font-headline font-black tracking-widest uppercase px-4 py-1 border-2 border-white shadow-md whitespace-nowrap flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{ticket.badgeText || 'MOST POPULAR // REBEL CHOICE'}</span>
                  </div>

                  <div>
                    {ticket.remaining && ticket.remaining <= 100 && (
                      <div className="flex justify-end mb-2">
                        <span className="text-[10px] font-mono bg-brand-red/30 border border-brand-red text-white px-2 py-0.5 font-bold uppercase">
                          {ticket.remaining} LEFT
                        </span>
                      </div>
                    )}

                    <h3 className="font-headline text-3xl font-black text-white uppercase">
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

                    <ul className="font-body text-base text-slate-100 space-y-3.5 mb-8 leading-snug">
                      {perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <Check className="w-5 h-5 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isSoldOut ? (
                    <button
                      type="button"
                      disabled
                      className="w-full text-center py-4 font-headline font-black text-base uppercase tracking-widest transition shadow-lg border-2 flex items-center justify-center gap-2 bg-slate-700 text-slate-400 border-slate-600 cursor-not-allowed"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>SOLD OUT</span>
                    </button>
                  ) : (
                    <a
                      href={checkoutHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center py-4 font-headline font-black text-base uppercase tracking-widest transition shadow-lg border-2 border-white flex items-center justify-center gap-2 cursor-pointer bg-brand-red hover:bg-brand-crimsonBright text-white shadow-[0_0_20px_rgba(200,16,46,0.6)]"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>BUY TICKET NOW</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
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
                  {ticket.remaining && ticket.remaining <= 50 && (
                    <div className="flex justify-end mb-2">
                      <span className="text-[10px] font-mono bg-amber-500/20 border border-amber-500 text-amber-300 px-2 py-0.5 font-bold uppercase">
                        {ticket.remaining} LEFT
                      </span>
                    </div>
                  )}

                  <h3 className="font-headline text-3xl font-black text-white uppercase">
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

                  <ul className="font-body text-base text-slate-200 space-y-3.5 mb-8 leading-snug">
                    {perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check className="w-5 h-5 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {isSoldOut ? (
                  <button
                    type="button"
                    disabled
                    className="w-full text-center py-4 border-2 font-headline font-black text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>SOLD OUT</span>
                  </button>
                ) : (
                  <a
                    href={checkoutHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-4 border-2 font-headline font-black text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 cursor-pointer bg-brand-deepBlue hover:bg-white hover:text-brand-navy border-brand-borderMuted text-white"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>BUY TICKET NOW</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            );
          })}

          <div className="bg-brand-navy border-4 border-brand-borderMuted p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-xs font-black tracking-widest uppercase text-slate-300">
                  SINGLE-DAY ENTRY
                </span>
                <span className="text-[10px] font-mono bg-brand-deepBlue border border-brand-borderMuted text-slate-300 px-2.5 py-0.5 font-bold uppercase tracking-wider">
                  TO BE ANNOUNCED
                </span>
              </div>

              <h3 className="font-headline text-3xl font-black text-white mt-1 uppercase">
                DAY TICKETS
              </h3>

              <div className="my-6">
                <span className="font-headline text-5xl sm:text-6xl text-slate-300 font-black uppercase">
                  TBA
                </span>
                <span className="block font-mono text-xs text-slate-400 uppercase tracking-wider mt-1">
                  PRICING &amp; RELEASE DATE TO BE ANNOUNCED
                </span>
              </div>

              <p className="font-body text-base text-slate-200 leading-relaxed mb-6">
                Individual day tickets for Friday, Saturday, and Sunday will be released at a later
                date.
              </p>

              <ul className="font-body text-base text-slate-200 space-y-3.5 mb-8 leading-snug">
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                  <span>Full day access to talks, live music &amp; comedy</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                  <span>Crafts, independent stalls &amp; licensed bar</span>
                </li>
              </ul>
            </div>

            <a
              href="#newsletter"
              className="w-full text-center py-4 border-2 font-headline font-black text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 cursor-pointer bg-brand-deepBlue hover:bg-white hover:text-brand-navy border-brand-borderMuted text-white"
            >
              <span>NOTIFY ME WHEN RELEASED</span>
            </a>
          </div>

          <div className="bg-brand-navy border-4 border-brand-borderMuted flex flex-col justify-between shadow-xl overflow-hidden md:col-span-2 lg:col-span-1">
            <div>
              <div className="relative aspect-video w-full bg-brand-deepBlue overflow-hidden border-b-2 border-brand-borderMuted/70">
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-brand-royalMid to-brand-deepBlue text-slate-300">
                  <Tent className="w-10 h-10 mb-2 text-brand-crimsonBright" />
                  <span className="font-headline text-xs uppercase tracking-widest">
                    Bell Tent Glamping Meadow
                  </span>
                </div>
                <img
                  src={glampingBellTentsImg}
                  alt="Canvas bell tents pitched in a Leicestershire meadow at golden hour with festoon lights"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 z-30 text-[10px] font-mono bg-brand-deepBlue/90 border border-white/40 text-white px-2.5 py-1 font-bold uppercase tracking-wider">
                  TO BE ANNOUNCED
                </span>
              </div>

              <div className="p-8 pb-0">
                <span className="font-headline text-xs font-black tracking-widest uppercase text-slate-300">
                  BOUTIQUE CAMPING
                </span>

                <h3 className="font-headline text-3xl font-black text-white mt-1 uppercase">
                  GLAMPING &amp; BELL TENTS
                </h3>

                <div className="my-5">
                  <span className="font-headline text-5xl sm:text-6xl text-slate-300 font-black uppercase">
                    TBA
                  </span>
                  <span className="block font-mono text-xs text-slate-400 uppercase tracking-wider mt-1">
                    PACKAGES &amp; PRICING TO BE ANNOUNCED
                  </span>
                </div>

                <p className="font-body text-base text-slate-200 leading-relaxed mb-5">
                  Upgrade your weekend stay with pre-pitched canvas bell tents in our dedicated
                  Leicestershire meadow.
                </p>

                <ul className="font-body text-base text-slate-200 space-y-3 mb-8 leading-snug">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                    <span>Pre-pitched spacious canvas bell tents</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-brand-crimsonBright font-bold shrink-0 mt-0.5" />
                    <span>Dedicated glamping field &amp; cosy setup</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-8 pt-0">
              <a
                href="#newsletter"
                className="w-full text-center py-4 border-2 font-headline font-black text-sm uppercase tracking-widest transition flex items-center justify-center gap-2 cursor-pointer bg-brand-deepBlue hover:bg-white hover:text-brand-navy border-brand-borderMuted text-white"
              >
                <span>NOTIFY ME WHEN RELEASED</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
