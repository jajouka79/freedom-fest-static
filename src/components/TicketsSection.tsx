import { TICKET_TIERS, TicketTier } from '../data/festivalData';

interface TicketsSectionProps {
  onSelectTier: (tier: TicketTier) => void;
}

export function TicketsSection({ onSelectTier }: TicketsSectionProps) {
  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalDeep via-brand-royalMid to-brand-deepBlue border-t-4 border-white relative"
      data-purpose="ticketing-matrix"
      id="tickets"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-brand-red text-white text-xs font-headline font-black tracking-widest px-4 py-1 uppercase border border-white mb-3">
            MOBILISATION PASSES
          </div>
          <h2 className="font-headline text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
            CHOOSE YOUR LEVEL OF MOBILISATION
          </h2>
          <p className="font-body text-sm sm:text-base text-slate-200 mt-3 font-medium">
            All tickets include access to grounds, camping space, unrestricted entry to all keynote
            arenas, and decentralized live broadcasts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TICKET_TIERS.map((tier) => {
            if (tier.featured) {
              return (
                <div
                  key={tier.id}
                  className="bg-brand-navy border-4 border-brand-red p-8 flex flex-col justify-between relative shadow-[0_0_40px_rgba(200,16,46,0.4)] transform lg:-translate-y-3"
                >
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white text-xs font-headline font-black tracking-widest uppercase px-4 py-1 border-2 border-white shadow-md whitespace-nowrap">
                    {tier.badgeText}
                  </div>
                  <div>
                    <div className="font-headline text-xs text-brand-crimsonBright font-black tracking-widest uppercase">
                      {tier.tierLabel}
                    </div>
                    <h3 className="font-headline text-3xl font-black text-white mt-1 uppercase">
                      {tier.name}
                    </h3>
                    <div className="my-6 tabular-nums">
                      <span className="font-headline text-6xl text-brand-crimsonBright font-black">
                        £{tier.price}
                      </span>
                      <span className="font-mono text-xs text-slate-300"> / INC. VAT</span>
                    </div>
                    <ul className="font-body text-xs text-slate-100 space-y-3 mb-8">
                      {tier.features.map((feat) => (
                        <li key={feat.label} className="flex items-center space-x-2">
                          <span className="text-brand-crimsonBright font-bold">✓</span>
                          <span>{feat.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTier(tier)}
                    className="w-full text-center py-4 bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-base uppercase tracking-widest transition shadow-lg border-2 border-white cursor-pointer"
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              );
            }

            return (
              <div
                key={tier.id}
                className="bg-brand-navy border-4 border-brand-borderMuted p-8 flex flex-col justify-between hover:border-white transition shadow-xl"
              >
                <div>
                  <div
                    className={`font-headline text-xs font-black tracking-widest uppercase ${
                      tier.id === 'day-rebel' ? 'text-brand-crimsonBright' : 'text-slate-300'
                    }`}
                  >
                    {tier.tierLabel}
                  </div>
                  <h3 className="font-headline text-3xl font-black text-white mt-1 uppercase">
                    {tier.name}
                  </h3>
                  <div className="my-6 tabular-nums">
                    <span className="font-headline text-6xl text-white font-black">
                      £{tier.price}
                    </span>
                    <span className="font-mono text-xs text-slate-400"> / INC. VAT</span>
                  </div>
                  <ul className="font-body text-xs text-slate-200 space-y-3 mb-8">
                    {tier.features.map((feat) => (
                      <li
                        key={feat.label}
                        className={`flex items-center space-x-2 ${
                          feat.included ? '' : 'text-slate-500'
                        }`}
                      >
                        <span className={feat.included ? 'text-brand-crimsonBright font-bold' : ''}>
                          {feat.included ? '✓' : '✕'}
                        </span>
                        <span>{feat.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTier(tier)}
                  className="w-full text-center py-4 bg-brand-deepBlue hover:bg-white hover:text-brand-navy border-2 border-brand-borderMuted font-headline font-black text-sm uppercase tracking-widest transition cursor-pointer"
                >
                  {tier.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
