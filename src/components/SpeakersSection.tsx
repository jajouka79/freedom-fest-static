import { useState } from 'react';
import { ENABLE_PROFILE_LINKS, EVENT_CONTENT } from '../data/eventContent';
import { SPEAKERS, Speaker } from '../data/speakers';
import { ArtistDetailProfile } from '../data/types';
import { StGeorgeCrossSvg } from './BritishFlags';
import { getProfilePath } from './ProfileDetailPage';
import { ProfileMainLinks } from './ProfileMainLinks';

interface SpeakersSectionProps {
  onSelectSpeaker: (profile: ArtistDetailProfile) => void;
}

function SpeakerImage({ speaker, interactive }: { speaker: Speaker; interactive: boolean }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-brand-deepBlue via-brand-navy to-brand-red/60 flex flex-col items-center justify-center p-6 text-center">
        <span className="material-symbols-outlined text-5xl text-white/80 mb-3" aria-hidden="true">
          record_voice_over
        </span>
        <span className="font-headline text-lg font-black uppercase tracking-widest text-white">
          {speaker.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={speaker.imageUrl}
      alt={speaker.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${
        speaker.imagePositionClass ?? 'object-center'
      } filter grayscale contrast-125${
        interactive ? ' group-hover:scale-105 transition-transform duration-500' : ''
      }`}
    />
  );
}

export function SpeakersSection({ onSelectSpeaker }: SpeakersSectionProps) {
  const publishedSpeakers = SPEAKERS.filter((speaker) => speaker.publish);

  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalDeep via-brand-navy to-brand-royalDeep border-t-4 border-brand-red relative diagonal-bg"
      data-purpose="booked-speakers"
      id="speakers"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6 pb-8 border-b-2 border-brand-borderMuted">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="bg-brand-red text-white text-xs font-headline font-black px-4 py-1 uppercase tracking-widest border border-white">
                GUEST SPEAKERS
              </div>
              <div className="w-16 h-4 bg-white border border-white overflow-hidden shadow-sm flex items-center justify-center">
                <StGeorgeCrossSvg />
              </div>
              <span className="text-brand-crimsonBright text-xs font-mono font-bold tracking-widest">
                // TALKS, PRESENTATIONS &amp; CONVERSATIONS
              </span>
            </div>
            <h2 className="font-headline text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              BOOKED SPEAKERS &amp; <span className="text-outline-white">CONVERSATIONS</span>
            </h2>
          </div>

          <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-5 py-3 font-mono text-xs flex items-center gap-3 self-start lg:self-auto">
            <span className="w-2.5 h-2.5 bg-emerald-400 inline-block" />
            <span className="text-slate-300">SPEAKER LINEUP:</span>
            <span className="text-emerald-400 font-black">
              {publishedSpeakers.length} CONFIRMED GUESTS
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {publishedSpeakers.map((speaker, idx) => {
            const isRedShadow = idx % 2 === 0;
            const profileHref = getProfilePath(speaker);
            const shadowClass = isRedShadow
              ? 'shadow-[10px_10px_0px_0px_#C8102E]'
              : 'shadow-[10px_10px_0px_0px_#012169]';

            return (
              <article
                key={speaker.id}
                className={`bg-brand-navy border-4 border-white ${shadowClass} relative overflow-hidden flex flex-col${
                  ENABLE_PROFILE_LINKS
                    ? ' group cursor-pointer transition-transform duration-200 hover:-translate-y-1'
                    : ''
                }`}
              >
                <div className="relative aspect-square overflow-hidden bg-slate-900">
                  <SpeakerImage speaker={speaker} interactive={ENABLE_PROFILE_LINKS} />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-navy/90 via-brand-navy/35 to-transparent pointer-events-none" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`font-headline text-3xl font-black text-white uppercase tracking-tight leading-tight${
                        ENABLE_PROFILE_LINKS
                          ? ' group-hover:text-brand-crimsonBright transition-colors'
                          : ''
                      }`}
                    >
                      {ENABLE_PROFILE_LINKS ? (
                        <a
                          href={profileHref}
                          onClick={(e) => {
                            if (
                              e.metaKey ||
                              e.ctrlKey ||
                              e.shiftKey ||
                              e.altKey ||
                              e.button !== 0
                            ) {
                              return;
                            }
                            e.preventDefault();
                            onSelectSpeaker(speaker);
                          }}
                          className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                          {speaker.title}
                        </a>
                      ) : (
                        speaker.title
                      )}
                    </h3>
                    {speaker.alias && (
                      <p className="font-mono text-xs font-black text-brand-crimsonBright uppercase tracking-wider mt-1">
                        {speaker.alias}
                      </p>
                    )}
                    <p className="font-body text-sm text-slate-300 mt-2 leading-relaxed">
                      {speaker.shortDescription}
                    </p>
                  </div>

                  <div>
                    <ProfileMainLinks links={speaker.links} />
                    <div className="mt-5 pt-4 border-t-2 border-brand-borderMuted flex items-center justify-between text-xs font-mono tabular-nums">
                      <span className="text-slate-400">{speaker.scheduleLabel}</span>
                      {ENABLE_PROFILE_LINKS ? (
                        <span className="text-emerald-400 font-black uppercase group-hover:text-white transition-colors">
                          VIEW DETAILS →
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-black uppercase">
                          {speaker.statusLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          <article
            className={`bg-brand-navy border-4 border-white ${
              publishedSpeakers.length % 2 === 0
                ? 'shadow-[10px_10px_0px_0px_#C8102E]'
                : 'shadow-[10px_10px_0px_0px_#012169]'
            } relative overflow-hidden flex flex-col`}
            aria-label="More speakers to come"
          >
            <div className="relative aspect-square overflow-hidden bg-brand-deepBlue flex flex-col items-center justify-center p-8 text-center">
              <div className="w-full h-full border-2 border-dashed border-brand-borderMuted/80 flex flex-col items-center justify-center p-6">
                <span
                  className="material-symbols-outlined text-5xl text-white/30 mb-3"
                  aria-hidden="true"
                >
                  record_voice_over
                </span>
                <span className="font-headline text-2xl font-black uppercase tracking-widest text-white/80">
                  MORE TO COME
                </span>
                <span className="font-mono text-[11px] text-slate-400 uppercase tracking-widest mt-1">
                  GUEST SPEAKERS TBA
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-navy/90 via-brand-navy/35 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 flex flex-wrap gap-2">
                <span
                  className={
                    publishedSpeakers.length % 2 === 0
                      ? 'bg-brand-red text-white text-[11px] font-headline font-black uppercase px-2.5 py-1'
                      : 'bg-white text-brand-navy text-[11px] font-headline font-black uppercase px-2.5 py-1'
                  }
                >
                  COMING SOON
                </span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline text-3xl font-black text-white uppercase tracking-tight leading-tight">
                  MORE TO COME
                </h3>
                <p className="font-body text-sm text-slate-300 mt-2 leading-relaxed">
                  More guest speakers, panel conversations will be announced soon.
                </p>
                <p className="font-mono text-sm text-slate-300 mt-3">
                  contact{' '}
                  <a
                    href={`mailto:${EVENT_CONTENT.brand.contactEmail}`}
                    className="text-brand-crimsonBright hover:text-white underline underline-offset-2 transition-colors"
                  >
                    {EVENT_CONTENT.brand.contactEmail}
                  </a>
                </p>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-brand-borderMuted flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-slate-400">DATE &amp; TIME TBA</span>
                <span className="text-slate-300 font-black uppercase">STAY TUNED</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
