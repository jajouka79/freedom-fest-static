import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { APP_CONFIG } from '../config';
import { SPEAKERS } from '../data/speakers';
import { ARTISTS } from '../data/artists';
import { ArtistDetailProfile } from '../data/types';
import { StGeorgeCrossSvg } from './BritishFlags';

interface ArtistDetailModalProps {
  profile: ArtistDetailProfile | null;
  onSelectProfile: (profile: ArtistDetailProfile) => void;
  onClose: () => void;
  onBookPass: () => void;
}

const ALL_PROFILES: ArtistDetailProfile[] = [
  ...(APP_CONFIG.artist_popup ? ARTISTS : []),
  ...(APP_CONFIG.speaker_popup ? SPEAKERS : []),
].filter((item) => item.publish);

export function ArtistDetailModal({
  profile,
  onSelectProfile,
  onClose,
  onBookPass,
}: ArtistDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [profile?.id]);

  useEffect(() => {
    if (!profile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [profile, onClose]);

  if (!profile) return null;

  const currentIdx = ALL_PROFILES.findIndex((item) => item.id === profile.id);
  const prevProfile =
    currentIdx >= 0
      ? ALL_PROFILES[(currentIdx - 1 + ALL_PROFILES.length) % ALL_PROFILES.length]
      : null;
  const nextProfile =
    currentIdx >= 0 ? ALL_PROFILES[(currentIdx + 1) % ALL_PROFILES.length] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-brand-deepBlue/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artist-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] w-full max-w-4xl relative my-auto">
        <div className="h-2.5 w-full bg-white overflow-hidden">
          <StGeorgeCrossSvg thin />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-brand-borderMuted">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
                <span className="text-brand-crimsonBright font-black uppercase">
                  {profile.kind}
                </span>
                <span aria-hidden="true">·</span>
                <span>{profile.category}</span>
                {profile.roleTag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{profile.roleTag}</span>
                  </>
                )}
              </div>
              <h3
                id="artist-detail-title"
                className="font-headline text-3xl sm:text-4xl font-black text-white uppercase mt-1 leading-none"
              >
                {profile.title}
              </h3>
              {profile.alias && (
                <p className="font-mono text-xs font-black text-brand-crimsonBright uppercase tracking-wider mt-1.5">
                  {profile.alias}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile details"
              className="p-2 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 items-start">
            <div className="md:col-span-5 space-y-4">
              <div className="relative aspect-square w-full overflow-hidden border-2 border-white bg-slate-950">
                {imgFailed ? (
                  <div className="w-full h-full bg-gradient-to-br from-brand-deepBlue via-brand-navy to-brand-red/60 flex flex-col items-center justify-center p-6 text-center">
                    <span className="font-headline text-xl font-black uppercase tracking-widest text-white">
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
                    className={`w-full h-full ${profile.imageFitClass ?? 'object-cover'} ${profile.imagePositionClass ?? 'object-center'} filter grayscale contrast-125`}
                  />
                )}
              </div>

              <div className="bg-brand-deepBlue border-2 border-brand-borderMuted p-4 space-y-2.5 font-mono text-xs">
                <div className="flex justify-between gap-3 border-b border-brand-borderMuted pb-2">
                  <span className="text-slate-400">ORIGIN</span>
                  <span className="text-white font-bold text-right">{profile.origin}</span>
                </div>
                <div className="flex justify-between gap-3 border-b border-brand-borderMuted pb-2">
                  <span className="text-slate-400">SCHEDULE</span>
                  <span className="text-white font-bold text-right">{profile.scheduleLabel}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-400">STATUS</span>
                  <span className="text-emerald-400 font-black text-right uppercase">
                    {profile.statusLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div>
                <h4 className="font-headline text-xs font-black uppercase tracking-widest text-brand-crimsonBright mb-1.5">
                  Festival Session
                </h4>
                <p className="font-headline text-2xl font-black text-white uppercase leading-snug">
                  {profile.sessionTitle}
                </p>
              </div>

              <div className="space-y-3 font-body text-sm text-slate-200 leading-relaxed">
                {profile.extendedBio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div>
                <h4 className="font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2">
                  Themes &amp; Focus
                </h4>
                <p className="font-mono text-xs text-white font-bold">
                  {profile.topics.join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2.5">
                  What To Expect
                </h4>
                <ul className="space-y-2 font-body text-xs sm:text-sm text-slate-200">
                  {profile.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-brand-crimsonBright font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t-2 border-brand-borderMuted flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {prevProfile && (
                <button
                  type="button"
                  onClick={() => onSelectProfile(prevProfile)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white font-headline font-bold text-xs uppercase cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              )}
              {nextProfile && (
                <button
                  type="button"
                  onClick={() => onSelectProfile(nextProfile)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white font-headline font-bold text-xs uppercase cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookPass();
              }}
              className="w-full sm:w-auto bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-xs tracking-widest px-8 sm:px-12 lg:px-16 py-3 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] cursor-pointer"
            >
              BOOK YOUR PASS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
