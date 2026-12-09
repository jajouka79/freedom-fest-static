import { LOGISTICS_CARDS } from '../data/logistics';

interface LocationSectionProps {
  onRegisterCoordinates: () => void;
}

export function LocationSection({ onRegisterCoordinates }: LocationSectionProps) {
  return (
    <section
      className="py-24 bg-brand-royalBright border-t-4 border-brand-red relative"
      data-purpose="location-grounds"
      id="location"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-brand-red text-white text-xs font-headline font-black tracking-widest px-4 py-1 uppercase border border-white mb-3">
            VENUE &amp; HOSPITALITY
          </div>
          <h2 className="font-headline text-5xl sm:text-6xl font-black uppercase tracking-tight text-white">
            LEICESTERSHIRE GROUNDS, LE12
          </h2>
          <p className="font-body text-slate-200 mt-3 text-sm md:text-base">
            Set across private open countryside in the heart of Leicestershire—easy to reach from
            every corner of Britain, with spacious meadow camping and proper British hospitality all
            weekend.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {LOGISTICS_CARDS.map((card) => (
              <div key={card.id} className="bg-brand-navy border-2 border-brand-borderMuted p-6">
                <div
                  className={
                    card.accent === 'red'
                      ? 'w-10 h-10 bg-brand-red flex items-center justify-center text-white mb-4 border border-white'
                      : 'w-10 h-10 bg-white flex items-center justify-center text-brand-navy mb-4 border border-brand-red'
                  }
                >
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    {card.icon}
                  </span>
                </div>
                <h4 className="font-headline text-xl font-bold uppercase text-white mb-2">
                  {card.title}
                </h4>
                <p className="font-body text-xs text-slate-300 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] p-8 text-center relative overflow-hidden">
              <div className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg">
                <span className="material-symbols-outlined text-white text-4xl" aria-hidden="true">
                  location_on
                </span>
              </div>
              <h3 className="font-headline text-4xl font-black text-white uppercase tracking-tight">
                LA FIELD GROUNDS
              </h3>
              <div className="w-16 h-1 bg-brand-red mx-auto my-3" />
              <p className="font-headline font-bold text-lg text-slate-200 uppercase tracking-widest">
                WYMESWOLD LANE, LEICESTERSHIRE <br />
                <span className="text-brand-crimsonBright">LE12 6TF</span>
              </p>
              <p className="font-mono text-xs text-slate-400 mt-4 leading-relaxed">
                EASY ACCESS VIA M1 &amp; LOUGHBOROUGH STATION // REGULAR FESTIVAL SHUTTLES
                OPERATING ALL WEEKEND.
              </p>
              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={onRegisterCoordinates}
                  className="w-full inline-block bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black py-4 uppercase tracking-widest text-sm border-2 border-white transition shadow-md cursor-pointer"
                >
                  REGISTER FOR ARRIVAL DETAILS
                </button>
                <span className="block font-label text-[10px] font-black uppercase tracking-[0.25em] text-slate-300">
                  48-HOUR PRE-EVENT LOCATION DISPATCH
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
