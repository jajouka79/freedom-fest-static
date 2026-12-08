import { PILLARS } from '../data/festivalData';
import { StGeorgeCrossSvg } from './BritishFlags';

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
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="bg-brand-red text-white text-xs font-headline font-black px-4 py-1 uppercase tracking-widest border border-white">
                OUR FOUR VALUES
              </div>
              <div className="w-16 h-4 bg-white border border-white overflow-hidden shadow-sm flex items-center justify-center">
                <StGeorgeCrossSvg />
              </div>
              <span className="text-brand-crimsonBright text-xs font-mono font-bold tracking-widest">
                // WHAT BRINGS US TOGETHER
              </span>
            </div>
            <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
              A FESTIVAL FOR{' '}
              <span className="bg-brand-red px-3 py-0.5 text-white italic underline decoration-4 decoration-white">
                MUSIC
              </span>{' '}
              AND <span className="text-outline-white">LIBERTY.</span>
            </h2>
          </div>
          <p className="font-body text-slate-200 text-base sm:text-lg max-w-md leading-relaxed font-medium">
            In the heart of Leicestershire, we gather for three days of live sound, thoughtful
            dialogue, shared laughter, and independent British enterprise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar) => {
            const hoverClass =
              pillar.hoverBorder === 'white' ? 'hover:border-white' : 'hover:border-brand-red';
            const badgeClasses =
              pillar.badgeStyle === 'white'
                ? 'bg-white text-brand-navy border-brand-red shadow-[3px_3px_0px_#C8102E]'
                : pillar.badgeStyle === 'deep'
                  ? 'bg-brand-deepBlue text-white border-white shadow-[3px_3px_0px_#fff]'
                  : 'bg-brand-red text-white border-white shadow-[3px_3px_0px_#000]';

            return (
              <div
                key={pillar.number}
                className={`bg-brand-navy border-4 border-brand-borderMuted p-8 relative group ${hoverClass} transition-all duration-300 shadow-xl flex flex-col justify-between`}
              >
                {pillar.flagPlacement === 'corner' ? (
                  <div className="absolute top-0 right-0 w-16 h-10 bg-white border-l-2 border-b-2 border-brand-borderMuted overflow-hidden opacity-90">
                    <StGeorgeCrossSvg />
                  </div>
                ) : (
                  <div className="w-16 h-4 bg-white border border-white overflow-hidden shadow-sm flex items-center justify-center mb-4">
                    <StGeorgeCrossSvg />
                  </div>
                )}

                <div>
                  <div
                    className={`w-14 h-14 font-headline text-3xl font-black flex items-center justify-center mb-6 border-2 ${badgeClasses}`}
                  >
                    {pillar.number}
                  </div>
                  <h3 className="font-headline text-2xl font-black tracking-wide uppercase text-white group-hover:text-brand-crimsonBright transition-colors mb-3">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-sm text-slate-200 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t-2 border-brand-borderMuted flex items-center justify-between font-mono text-xs text-slate-300">
                  <span>{pillar.venueLabel}</span>
                  <span className={`${pillar.statusColorClass} font-bold`}>
                    {pillar.statusLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
