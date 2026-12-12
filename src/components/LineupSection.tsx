import { useState } from 'react';
import { ARTISTS, ArtistCard } from '../data/artists';
import { ENABLE_PROFILE_LINKS, EVENT_CONTENT } from '../data/eventContent';
import { ArtistDetailProfile } from '../data/types';
import { StGeorgeCrossSvg } from './BritishFlags';
import { getProfilePath } from './ProfileDetailPage';
import { ProfileMainLinks } from './ProfileMainLinks';

interface LineupSectionProps {
  onSelectArtist: (profile: ArtistDetailProfile) => void;
}

function ArtistImage({ card, interactive }: { card: ArtistCard; interactive: boolean }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-brand-deepBlue via-brand-navy to-brand-red/60 flex flex-col items-center justify-center p-6 text-center">
        <span className="material-symbols-outlined text-5xl text-white/80 mb-3" aria-hidden="true">
          {card.category === 'Keynote & Debate' ? 'campaign' : 'graphic_eq'}
        </span>
        <span className="font-headline text-lg font-black uppercase tracking-widest text-white">
          {card.title}
        </span>
        <span className="font-mono text-xs text-slate-300 mt-1">{card.roleTag}</span>
      </div>
    );
  }

  return (
    <img
      src={card.imageUrl}
      alt={card.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full ${card.imageFitClass ?? 'object-cover'} ${
        card.imagePositionClass ?? 'object-center'
      } filter grayscale contrast-125${
        interactive ? ' group-hover:scale-105 transition-transform duration-500' : ''
      }`}
    />
  );
}

const SHOW_FULL_PROGRAMME_BANNER = false;

export function LineupSection({ onSelectArtist }: LineupSectionProps) {
  const publishedArtists = ARTISTS.filter((card) => card.publish);

  return (
    <section
      className="py-24 bg-gradient-to-b from-brand-royalMid via-brand-royalVibrant to-brand-royalDeep border-t-4 border-white relative"
      data-purpose="lineup-showcase"
      id="lineup"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="bg-brand-red text-white text-xs font-headline font-black px-4 py-1 uppercase tracking-widest border border-white">
                LIVE ARTISTS
              </div>
              <div className="w-16 h-4 bg-white border border-white overflow-hidden shadow-sm flex items-center justify-center">
                <StGeorgeCrossSvg />
              </div>
              <span className="text-brand-crimsonBright text-xs font-mono font-bold tracking-widest">
                // BANDS &amp; PERFORMANCES
              </span>
            </div>
            <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
              LIVE MUSIC &amp; <span className="text-outline-white">COMEDY</span>
            </h2>
          </div>
          <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-5 py-3 font-mono text-xs flex items-center gap-3 self-start md:self-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-crimsonBright animate-ping" />
            <span className="text-slate-300">STATUS: </span>
            <span className="text-brand-crimsonBright font-black">LINEUP SO FAR</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedArtists.map((card, idx) => {
            const isRedBadge = idx % 2 === 0;
            const shadowClass =
              card.shadowAccent === 'royal'
                ? 'shadow-[10px_10px_0px_0px_#012169]'
                : 'shadow-[10px_10px_0px_0px_#C8102E]';
            const profileHref = getProfilePath(card);

            return (
              <article
                key={card.id}
                className={`bg-brand-navy border-4 border-white ${shadowClass} relative overflow-hidden flex flex-col${
                  ENABLE_PROFILE_LINKS
                    ? ' group cursor-pointer transition-transform duration-200 hover:-translate-y-1'
                    : ''
                }`}
              >
                <div className="relative aspect-square overflow-hidden bg-slate-950">
                  <ArtistImage card={card} interactive={ENABLE_PROFILE_LINKS} />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="mb-3 flex flex-wrap gap-2">
                      <span
                        className={
                          isRedBadge
                            ? 'bg-brand-red text-white text-[11px] font-headline font-black uppercase px-2.5 py-1'
                            : 'bg-white text-brand-navy text-[11px] font-headline font-black uppercase px-2.5 py-1'
                        }
                      >
                        {card.roleTag}
                      </span>
                    </div>
                    <h3
                      className={`font-headline text-3xl font-black text-white uppercase tracking-tight${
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
                            onSelectArtist(card);
                          }}
                          className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                          {card.title}
                        </a>
                      ) : (
                        card.title
                      )}
                    </h3>
                    {card.alias && (
                      <p className="font-mono text-xs font-black text-brand-crimsonBright uppercase tracking-wider mt-1">
                        {card.alias}
                      </p>
                    )}
                    <p className="font-body text-sm text-slate-300 mt-2 leading-relaxed">
                      {card.shortDescription}
                    </p>
                  </div>

                  <div>
                    <ProfileMainLinks links={card.links} />
                    <div className="mt-5 pt-4 border-t-2 border-brand-borderMuted flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-400">{card.timeLabel}</span>
                      {ENABLE_PROFILE_LINKS ? (
                        <span className="text-brand-crimsonBright font-black uppercase group-hover:text-white transition-colors">
                          VIEW DETAILS →
                        </span>
                      ) : (
                        <span className="text-brand-crimsonBright font-black uppercase">
                          {card.statusLabel}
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
              publishedArtists.length % 2 === 0
                ? 'shadow-[10px_10px_0px_0px_#012169]'
                : 'shadow-[10px_10px_0px_0px_#C8102E]'
            } relative overflow-hidden flex flex-col`}
            aria-label="More artists to come"
          >
            <div className="relative aspect-square overflow-hidden bg-brand-deepBlue flex flex-col items-center justify-center p-8 text-center">
              <div className="w-full h-full border-2 border-dashed border-brand-borderMuted/80 flex flex-col items-center justify-center p-6">
                <span
                  className="material-symbols-outlined text-5xl text-white/30 mb-3"
                  aria-hidden="true"
                >
                  graphic_eq
                </span>
                <span className="font-headline text-2xl font-black uppercase tracking-widest text-white/80">
                  MORE TO COME
                </span>
                <span className="font-mono text-[11px] text-slate-400 uppercase tracking-widest mt-1">
                  LINEUP ANNOUNCEMENTS TBA
                </span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <span
                    className={
                      publishedArtists.length % 2 === 0
                        ? 'bg-brand-red text-white text-[11px] font-headline font-black uppercase px-2.5 py-1'
                        : 'bg-white text-brand-navy text-[11px] font-headline font-black uppercase px-2.5 py-1'
                    }
                  >
                    COMING SOON
                  </span>
                </div>
                <h3 className="font-headline text-3xl font-black text-white uppercase tracking-tight">
                  MORE TO COME
                </h3>
                <p className="font-body text-sm text-slate-300 mt-2 leading-relaxed">
                  Further live bands, acoustic acts, and special festival performances will be
                  announced soon.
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
              <div className="mt-6 pt-4 border-t-2 border-brand-borderMuted flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400">SCHEDULE: TBA</span>
                <span className="text-slate-300 font-black uppercase">STAY TUNED</span>
              </div>
            </div>
          </article>
        </div>

        {SHOW_FULL_PROGRAMME_BANNER && (
          <div className="mt-14 bg-brand-deepBlue border-2 border-brand-borderMuted p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="text-brand-crimsonBright font-headline font-black text-xs tracking-widest uppercase">
                // FULL FESTIVAL PROGRAMME
              </span>
              <h4 className="font-headline text-2xl md:text-3xl font-black text-white uppercase mt-1">
                PLUS OVER 35 BANDS, SPEAKERS &amp; COMMUNITY WORKSHOPS
              </h4>
              <p className="font-body text-xs text-slate-300 mt-1">
                Full running order and festival grounds map shared ahead of opening weekend.
              </p>
            </div>
            <button
              type="button"
              onClick={() => publishedArtists[0] && onSelectArtist(publishedArtists[0])}
              className="bg-white text-brand-royal hover:bg-brand-red hover:text-white font-headline font-black text-sm tracking-widest px-8 py-4 uppercase transition-all shadow-[4px_4px_0px_#C8102E] whitespace-nowrap cursor-pointer"
            >
              VIEW &amp; DOWNLOAD PROGRAMME
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
