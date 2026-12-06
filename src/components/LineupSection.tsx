import { useState } from 'react';
import { HEADLINERS, HeadlinerCard } from '../data/festivalData';
import { StGeorgeCrossSvg } from './BritishFlags';

interface LineupSectionProps {
  onOpenRosterDossier: (initialFilter?: string) => void;
}

function HeadlinerImage({ card }: { card: HeadlinerCard }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-brand-deepBlue via-brand-navy to-brand-red/60 flex flex-col items-center justify-center p-6 text-center">
        <span className="material-symbols-outlined text-5xl text-white/80 mb-3" aria-hidden="true">
          {card.category === 'Speakers' ? 'campaign' : 'graphic_eq'}
        </span>
        <span className="font-headline text-lg font-black uppercase tracking-widest text-white">
          {card.title}
        </span>
        <span className="font-mono text-xs text-slate-300 mt-1">{card.stageTag}</span>
      </div>
    );
  }

  return (
    <img
      src={card.imageUrl}
      alt={card.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
    />
  );
}

export function LineupSection({ onOpenRosterDossier }: LineupSectionProps) {
  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalMid via-brand-royalVibrant to-brand-royalDeep border-t-4 border-white relative"
      data-purpose="lineup-showcase"
      id="lineup"
    >
      <div id="speakers" className="absolute -top-24" aria-hidden="true" />
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-brand-crimsonBright text-xs font-headline font-black tracking-widest uppercase mb-3">
              <span className="w-3 h-3 bg-brand-red inline-block" />
              <span>UNFILTERED VOICES &amp; SOUNDS</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
              HEADLINERS &amp; COMBATANTS
            </h2>
          </div>
          <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-5 py-3 font-mono text-xs flex items-center gap-3 self-start md:self-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-crimsonBright animate-ping" />
            <span className="text-slate-300">REVEAL STATUS: </span>
            <span className="text-brand-crimsonBright font-black">PHASE 01 DISCLOSED</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HEADLINERS.map((card) => {
            const shadowClass =
              card.shadowAccent === 'royal'
                ? 'shadow-[10px_10px_0px_0px_#012169]'
                : 'shadow-[10px_10px_0px_0px_#C8102E]';

            return (
              <article
                key={card.id}
                onClick={() => onOpenRosterDossier(card.stageTag)}
                className={`bg-brand-navy border-4 border-white ${shadowClass} relative overflow-hidden group cursor-pointer flex flex-col`}
              >
                <div className="h-2.5 w-full bg-white overflow-hidden flex items-center justify-center">
                  <StGeorgeCrossSvg thin />
                </div>

                <div className="relative h-80 overflow-hidden bg-slate-900">
                  <HeadlinerImage card={card} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 flex flex-wrap gap-2">
                    {card.tagOrder === 'red-first' ? (
                      <>
                        <span className="bg-brand-red text-white text-[11px] font-headline font-black uppercase px-2.5 py-1">
                          {card.stageTag}
                        </span>
                        <span className="bg-white text-brand-navy text-[11px] font-headline font-black uppercase px-2 py-1">
                          {card.roleTag}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="bg-white text-brand-navy text-[11px] font-headline font-black uppercase px-2.5 py-1">
                          {card.stageTag}
                        </span>
                        <span className="bg-brand-red text-white text-[11px] font-headline font-black uppercase px-2 py-1">
                          {card.roleTag}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-headline text-3xl font-black text-white uppercase tracking-tight group-hover:text-brand-crimsonBright transition-colors">
                      {card.title}
                    </h3>
                    <p className="font-body text-xs text-slate-300 mt-2 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t-2 border-brand-borderMuted flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-400">{card.timeLabel}</span>
                    <span
                      className={
                        card.statusHighlight
                          ? 'text-brand-crimsonBright font-black uppercase'
                          : 'text-white font-black uppercase'
                      }
                    >
                      {card.statusLabel}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 bg-brand-deepBlue border-2 border-brand-borderMuted p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="text-brand-crimsonBright font-headline font-black text-xs tracking-widest uppercase">
              // SECRET GUEST COHORTS
            </span>
            <h4 className="font-headline text-2xl md:text-3xl font-black text-white uppercase mt-1">
              PLUS OVER 35 ADDITIONAL BANDS, ESSAYISTS &amp; SATELLITE STAGES
            </h4>
            <p className="font-body text-xs text-slate-300 mt-1">
              Full performance times and underground stage maps dispatched via Signal / Encrypted
              Dispatch.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenRosterDossier('ALL')}
            className="bg-white text-brand-royal hover:bg-brand-red hover:text-white font-headline font-black text-sm tracking-widest px-8 py-4 uppercase transition-all shadow-[4px_4px_0px_#C8102E] whitespace-nowrap cursor-pointer"
          >
            DOWNLOAD ROSTER DOSSIER [.PDF]
          </button>
        </div>
      </div>
    </section>
  );
}
