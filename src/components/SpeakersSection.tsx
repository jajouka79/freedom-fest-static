import { BOOKED_SPEAKERS } from '../data/festivalData';
import { StGeorgeCrossSvg } from './BritishFlags';

interface SpeakersSectionProps {
  onOpenSpeakerDossier: (stage: string) => void;
}

export function SpeakersSection({ onOpenSpeakerDossier }: SpeakersSectionProps) {
  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalDeep via-brand-navy to-brand-royalDeep border-t-4 border-brand-red relative diagonal-bg"
      data-purpose="booked-speakers"
      id="speakers"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6 pb-8 border-b-2 border-brand-borderMuted">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="bg-brand-red text-white text-xs font-headline font-black px-4 py-1 uppercase tracking-widest border border-white">
                KEYNOTE SPEAKERS
              </div>
              <div className="w-16 h-4 bg-white border border-white overflow-hidden shadow-sm flex items-center justify-center">
                <StGeorgeCrossSvg />
              </div>
              <span className="text-brand-crimsonBright text-xs font-mono font-bold tracking-widest">
                // CONFIRMED ROSTER
              </span>
            </div>
            <h2 className="font-headline text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              BOOKED SPEAKERS &amp; <span className="text-outline-white">DEBATERS</span>
            </h2>
          </div>

          <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-5 py-3 font-mono text-xs flex items-center gap-3 self-start lg:self-auto">
            <span className="w-2.5 h-2.5 bg-emerald-400 inline-block" />
            <span className="text-slate-300">SPEAKER STATUS:</span>
            <span className="text-emerald-400 font-black">4 CONFIRMED &amp; BOOKED</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BOOKED_SPEAKERS.map((speaker, idx) => {
            const isRedShadow = idx % 2 === 0;
            return (
              <article
                key={speaker.id}
                onClick={() => onOpenSpeakerDossier('Keynote & Debate')}
                className={`bg-brand-navy border-4 border-white ${
                  isRedShadow
                    ? 'shadow-[8px_8px_0px_0px_#C8102E]'
                    : 'shadow-[8px_8px_0px_0px_#012169]'
                } relative overflow-hidden group cursor-pointer flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1`}
              >
                <div className="h-2.5 w-full bg-white overflow-hidden flex items-center justify-center">
                  <StGeorgeCrossSvg thin />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`w-12 h-12 font-headline text-2xl font-black flex items-center justify-center border-2 ${
                          isRedShadow
                            ? 'bg-brand-red text-white border-white shadow-[3px_3px_0px_#000]'
                            : 'bg-white text-brand-navy border-brand-red shadow-[3px_3px_0px_#C8102E]'
                        }`}
                      >
                        {speaker.number}
                      </div>
                      <span className="bg-brand-deepBlue border border-brand-borderMuted px-2.5 py-1 font-mono text-[11px] font-bold text-slate-200 uppercase">
                        {speaker.stage}
                      </span>
                    </div>

                    <h3 className="font-headline text-2xl sm:text-3xl font-black uppercase tracking-tight text-white group-hover:text-brand-crimsonBright transition-colors leading-tight">
                      {speaker.name}
                    </h3>
                    {speaker.alias && (
                      <p className="font-mono text-xs font-black text-brand-crimsonBright uppercase tracking-wider mt-1">
                        {speaker.alias}
                      </p>
                    )}
                    <p className="font-body text-xs text-slate-300 mt-3 leading-relaxed">
                      {speaker.focus}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t-2 border-brand-borderMuted flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-300">
                      {speaker.day} · {speaker.time}
                    </span>
                    <span className="text-emerald-400 font-black uppercase">{speaker.status}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
