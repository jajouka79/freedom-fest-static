import { Laugh, Mic, Music, Tent } from 'lucide-react';
import { PILLARS, PillarIcon } from '../data/pillars';

function renderPillarIcon(icon: PillarIcon) {
  const iconClass = 'w-6 h-6';
  switch (icon) {
    case 'talks':
      return <Mic className={iconClass} aria-hidden="true" />;
    case 'music':
      return <Music className={iconClass} aria-hidden="true" />;
    case 'comedy':
      return <Laugh className={iconClass} aria-hidden="true" />;
    case 'festival':
      return <Tent className={iconClass} aria-hidden="true" />;
  }
}

export function PillarsSection() {
  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalDeep via-brand-royalBright to-brand-royalMid diagonal-bg relative"
      data-purpose="four-pillars-manifesto"
      id="pillars"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 pb-8 border-b-2 border-brand-borderMuted">
          <div className="max-w-3xl">
            <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
              A FESTIVAL FOR{' '}
              <span className="bg-brand-red px-3 py-0.5 text-white italic underline decoration-4 decoration-white">
                MUSIC
              </span>{' '}
              AND <span className="text-outline-white">LIBERTY.</span>
            </h2>
          </div>
          <p className="font-body text-slate-200 text-base sm:text-lg max-w-xl leading-relaxed font-medium">
            Join us for the weekend of 30th July 2027 and enjoy live entertainment, crafts, stalls,
            activities, a fully licensed bar and camping. Connect with like-minded people, discover
            new perspectives, forge lasting friendships and be part of a growing community that
            celebrates and champions freedom and individual liberty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar) => {
            const isRed = pillar.accent === 'red';
            const cardAccentClass = isRed
              ? 'border-t-brand-red hover:border-brand-red'
              : 'border-t-white hover:border-white';
            const badgeClass = isRed
              ? 'bg-brand-red text-white border-2 border-white shadow-[4px_4px_0px_#000B26]'
              : 'bg-white text-brand-navy border-2 border-brand-red shadow-[4px_4px_0px_#C8102E]';

            return (
              <div
                key={pillar.id}
                className={`bg-brand-navy border-4 border-brand-borderMuted ${cardAccentClass} p-8 relative group transition-colors duration-200 shadow-xl flex flex-col`}
              >
                <div className={`w-12 h-12 flex items-center justify-center mb-6 ${badgeClass}`}>
                  {renderPillarIcon(pillar.icon)}
                </div>

                <div>
                  <h3 className="font-headline text-2xl font-black tracking-wide uppercase text-white group-hover:text-brand-crimsonBright transition-colors mb-3">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-sm text-slate-200 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
