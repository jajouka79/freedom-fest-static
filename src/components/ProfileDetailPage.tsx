import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Heart,
  Link2,
  Music,
  Podcast,
  Send,
  Video,
} from 'lucide-react';
import { ArtistDetailProfile, ProfileLink, ProfileLinkPlatform } from '../data/types';

interface ProfileDetailPageProps {
  profile: ArtistDetailProfile;
  links: ProfileLink[];
  prevProfile: ArtistDetailProfile | null;
  nextProfile: ArtistDetailProfile | null;
  onNavigateProfile: (profile: ArtistDetailProfile) => void;
  onBackToSection: (sectionId: 'lineup' | 'speakers') => void;
  onBookPass: () => void;
}

function formatLinkDisplayHost(url: string): string {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    const path = parsed.pathname.replace(/\/+$/, '');
    if (path && path !== '/') {
      const compact = `${host}${path}`;
      return compact.length > 38 ? `${compact.slice(0, 35)}...` : compact;
    }
    return host;
  } catch {
    return url;
  }
}

export function PlatformIcon({ platform }: { platform: ProfileLinkPlatform }) {
  const cls = 'w-4 h-4 shrink-0';
  switch (platform) {
    case 'website':
      return <Globe className={cls} aria-hidden="true" />;
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.623.623 0 0 1-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.623.623 0 1 1-.277-1.215c3.809-.87 7.077-.496 9.713 1.115a.623.623 0 0 1 .206.857zm1.224-2.723a.78.78 0 0 1-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.78.78 0 0 1-.452-1.493c3.632-1.102 8.147-.568 11.233 1.329a.78.78 0 0 1 .256 1.073zm.105-2.835c-3.223-1.914-8.54-2.09-11.618-1.156a.935.935 0 1 1-.543-1.79c3.532-1.072 9.404-.865 13.115 1.338a.936.936 0 0 1-.954 1.608z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'apple-music':
    case 'amazon-music':
    case 'soundcloud':
    case 'distrokid':
    case 'bandcamp':
      return <Music className={cls} aria-hidden="true" />;
    case 'vimeo':
    case 'rumble':
    case 'bitchute':
    case 'odysee':
      return <Video className={cls} aria-hidden="true" />;
    case 'telegram':
      return <Send className={cls} aria-hidden="true" />;
    case 'podcast':
      return <Podcast className={cls} aria-hidden="true" />;
    case 'patreon':
    case 'buymeacoffee':
      return <Heart className={cls} aria-hidden="true" />;
    default:
      return <Link2 className={cls} aria-hidden="true" />;
  }
}

export function getProfilePath(profile: Pick<ArtistDetailProfile, 'id' | 'kind'>): string {
  const segment = profile.kind === 'Artist' ? 'artists' : 'speakers';
  return `/${segment}/${encodeURIComponent(profile.id)}`;
}

export function ProfileDetailPage({
  profile,
  links,
  prevProfile,
  nextProfile,
  onNavigateProfile,
  onBackToSection,
  onBookPass,
}: ProfileDetailPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [profile.id]);

  const backSection: 'lineup' | 'speakers' = profile.kind === 'Artist' ? 'lineup' : 'speakers';
  const backLabel =
    profile.kind === 'Artist' ? 'Back to Live Music & Comedy' : 'Back to Guest Speakers';

  return (
    <section
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-brand-royalDeep via-brand-navy to-brand-royalDeep relative min-h-[70vh]"
      aria-labelledby="profile-page-title"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href={`/#${backSection}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onBackToSection(backSection);
            }}
            className="inline-flex items-center gap-2 bg-brand-deepBlue hover:bg-brand-red text-white font-headline font-black text-xs tracking-widest px-5 py-3 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </a>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
            <span className="text-brand-crimsonBright font-black uppercase">{profile.kind}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.category}</span>
            {profile.roleTag && (
              <>
                <span aria-hidden="true">·</span>
                <span>{profile.roleTag}</span>
              </>
            )}
          </div>
        </div>

        <article className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] relative">
          <div className="p-6 sm:p-10 lg:p-12">
            <div className="pb-6 border-b-2 border-brand-borderMuted">
              <h1
                id="profile-page-title"
                className="font-headline text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-none [text-wrap:balance]"
              >
                {profile.title}
              </h1>
              {profile.alias && (
                <p className="font-mono text-sm font-black text-brand-crimsonBright uppercase tracking-wider mt-2.5">
                  {profile.alias}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="relative aspect-square w-full overflow-hidden border-2 border-white bg-slate-950">
                  {imgFailed ? (
                    <div className="w-full h-full bg-gradient-to-br from-brand-deepBlue via-brand-navy to-brand-red/60 flex flex-col items-center justify-center p-6 text-center">
                      <span className="font-headline text-2xl font-black uppercase tracking-widest text-white">
                        {profile.title}
                      </span>
                      {profile.roleTag && (
                        <span className="font-mono text-xs text-slate-300 mt-1">
                          {profile.roleTag}
                        </span>
                      )}
                    </div>
                  ) : (
                    <img
                      src={profile.imageUrl}
                      alt={profile.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className={`w-full h-full ${profile.imageFitClass ?? 'object-cover'} ${
                        profile.imagePositionClass ?? 'object-center'
                      } filter grayscale contrast-125`}
                    />
                  )}
                </div>

                <div className="bg-brand-deepBlue border-2 border-brand-borderMuted p-5 space-y-3 font-mono text-xs">
                  <div className="flex justify-between gap-3 border-b border-brand-borderMuted pb-2.5">
                    <span className="text-slate-400">ORIGIN</span>
                    <span className="text-white font-bold text-right">{profile.origin}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-400">SCHEDULE</span>
                    <span className="text-white font-bold text-right">{profile.scheduleLabel}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-brand-crimsonBright mb-2">
                    Festival Session
                  </h2>
                  <p className="font-headline text-2xl sm:text-3xl font-black text-white uppercase leading-snug">
                    {profile.sessionTitle}
                  </p>
                </div>

                <div className="space-y-4 font-body text-base text-slate-200 leading-relaxed">
                  {profile.extendedBio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {links.length > 0 && (
                  <div className="pt-2 border-t-2 border-brand-borderMuted">
                    <h2 className="font-headline text-xs font-black uppercase tracking-widest text-brand-crimsonBright mb-3">
                      Websites &amp; Social Media
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {links.map((link) => (
                        <a
                          key={`${link.platform}-${link.url}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 bg-brand-deepBlue hover:bg-brand-red border-2 border-white/80 hover:border-white px-4 py-3 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-brand-crimsonBright group-hover:text-white transition-colors">
                              <PlatformIcon platform={link.platform} />
                            </span>
                            <div className="min-w-0">
                              <div className="font-headline text-sm font-black uppercase tracking-wide text-white leading-tight truncate">
                                {link.label}
                              </div>
                              <div className="font-mono text-[11px] text-slate-300 group-hover:text-white/90 truncate">
                                {formatLinkDisplayHost(link.url)}
                              </div>
                            </div>
                          </div>
                          <ExternalLink
                            className="w-4 h-4 text-slate-300 group-hover:text-white shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {profile.topics.length > 0 && (
                  <p className="font-mono text-xs text-white font-bold">
                    {profile.topics.join(' · ')}
                  </p>
                )}

                {profile.highlights.length > 0 && (
                  <div className="space-y-3 font-body text-sm sm:text-base text-slate-200 leading-relaxed">
                    {profile.highlights.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t-2 border-brand-borderMuted flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {prevProfile && (
                  <a
                    href={getProfilePath(prevProfile)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigateProfile(prevProfile);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white font-headline font-bold text-xs uppercase transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate max-w-[180px]">{prevProfile.title}</span>
                  </a>
                )}
                {nextProfile && (
                  <a
                    href={getProfilePath(nextProfile)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigateProfile(nextProfile);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white font-headline font-bold text-xs uppercase transition-colors"
                  >
                    <span className="truncate max-w-[180px]">{nextProfile.title}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onBookPass}
                className="w-full sm:w-auto bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-xs tracking-widest px-8 sm:px-12 py-3.5 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] cursor-pointer whitespace-nowrap"
              >
                BOOK YOUR PASS
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
