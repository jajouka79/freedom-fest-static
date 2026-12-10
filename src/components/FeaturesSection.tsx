import { Laugh, Mic, Music, Tent } from 'lucide-react';
import { EVENT_CONTENT } from '../data/eventContent';
import { FEATURE_BOXES, FeatureBoxIcon } from '../data/featureBoxes';

function renderFeatureIcon(icon: FeatureBoxIcon) {
  const iconClass = 'w-5 h-5';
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

export function FeaturesSection() {
  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalDeep via-brand-royalBright to-brand-royalMid diagonal-bg relative"
      data-purpose="festival-features"
      id="features"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 pb-8 border-b-2 border-brand-borderMuted">
          <div className="max-w-3xl">
            <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-[1.08]">
              {EVENT_CONTENT.manifesto.prefix}{' '}
              <span className="bg-brand-red px-3 py-0.5 text-white italic underline decoration-4 decoration-white">
                {EVENT_CONTENT.manifesto.highlight}
              </span>{' '}
              {EVENT_CONTENT.manifesto.suffix}{' '}
              <span className="text-outline-white">{EVENT_CONTENT.manifesto.outline}</span>
            </h2>
          </div>
          <p className="font-body text-slate-200 text-base sm:text-lg max-w-xl leading-relaxed font-medium">
            {EVENT_CONTENT.manifesto.shortIntro} {EVENT_CONTENT.manifesto.extendedIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURE_BOXES.map((featureBox) => {
            const isRed = featureBox.accent === 'red';
            const cardShadowClass = isRed
              ? 'shadow-[8px_8px_0px_0px_#C8102E]'
              : 'shadow-[8px_8px_0px_0px_#012169]';
            const badgeClass = isRed
              ? 'bg-brand-red text-white border border-white shadow-[3px_3px_0px_0px_#012169]'
              : 'bg-white text-brand-navy border border-brand-red shadow-[3px_3px_0px_0px_#C8102E]';

            return (
              <div
                key={featureBox.id}
                className={`bg-brand-navy border-2 border-white ${cardShadowClass} p-6 relative group transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 flex flex-col`}
              >
                <div className={`w-10 h-10 flex items-center justify-center mb-4 ${badgeClass}`}>
                  {renderFeatureIcon(featureBox.icon)}
                </div>

                <div>
                  <h3 className="font-headline text-xl font-bold tracking-wide uppercase text-white group-hover:text-brand-crimsonBright transition-colors mb-2">
                    {featureBox.title}
                  </h3>
                  <p className="font-body text-sm text-slate-200 leading-relaxed">
                    {featureBox.description}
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
