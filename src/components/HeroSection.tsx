import { useEffect, useState } from 'react';
import { StGeorgeCrossSvg, UnionJackSvg } from './BritishFlags';

interface HeroSectionProps {
  onEnlistClick: () => void;
}

const SHOW_EVENT_DATES = false;
const TARGET_EVENT_TIMESTAMP = new Date('2027-07-27T12:00:00+01:00').getTime();

function getCountdownParts() {
  const diffMs = Math.max(0, TARGET_EVENT_TIMESTAMP - Date.now());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function HeroSection({ onEnlistClick }: HeroSectionProps) {
  const [countdown, setCountdown] = useState(getCountdownParts);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[90vh] union-jack-hero-bg flex items-center justify-center overflow-hidden py-16 lg:py-24 border-b-4 border-brand-red"
      data-purpose="hero-banner"
    >
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-red/30 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-royalVibrant/50 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-8 sm:px-12 lg:px-16 relative z-10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="inline-flex items-center bg-brand-red text-white text-xs md:text-sm font-headline font-black tracking-widest uppercase px-4 py-1.5 border-2 border-white shadow-[4px_4px_0px_#000]">
            MUSIC, COMMUNITY &amp; LIBERTY // LEICESTERSHIRE
          </div>
          <div className="sovereignty-badge bg-brand-red w-9 h-9 flex items-center justify-center border-2 border-white shadow-[2px_2px_0px_#000]">
            <span className="material-symbols-outlined text-white text-sm" aria-hidden="true">
              workspace_premium
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <h1 className="font-headline tracking-tighter text-5xl sm:text-7xl xl:text-8xl 2xl:text-9xl font-black uppercase leading-[0.88] text-white">
              CELEBRATING
              <br />
              <span className="text-brand-crimsonBright drop-shadow-[4px_4px_0px_#ffffff] inline-block">
                FREEDOM.
              </span>
              <br />
              MUSIC &amp;{' '}
              <span className="text-white drop-shadow-[4px_4px_0px_#C8102E]">LIBERTY.</span>
            </h1>

            <p className="font-body text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed border-l-4 border-brand-red pl-5 py-1 font-medium bg-brand-navy/60 backdrop-blur-sm p-4 border border-brand-borderMuted">
              Freedom Fest brings people together in the heart of Leicestershire for three days of{' '}
              <strong className="text-white underline decoration-brand-red decoration-4 font-black">
                live music, open conversation, and shared British values
              </strong>
              . Independent musicians, guest speakers, comedians, and local makers gather to
              celebrate personal liberty, creative expression, and genuine community spirit—free
              from corporate gatekeeping.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onEnlistClick}
                className="inline-block bg-brand-red hover:bg-brand-crimsonBright text-white font-headline text-xl font-black tracking-widest px-10 py-5 uppercase border-4 border-white shadow-[8px_8px_0px_#000B26] hover:shadow-[2px_2px_0px_#000B26] transition-all transform hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer"
              >
                BOOK YOUR PASS
              </button>
              <a
                className="inline-flex items-center space-x-2 font-headline font-black text-sm uppercase tracking-widest text-white px-8 py-5 border-4 border-white bg-brand-navy hover:bg-white hover:text-brand-royal transition shadow-[6px_6px_0px_#000B26]"
                href="#pillars"
              >
                <span>OUR FOUR VALUES</span>
                <span className="text-brand-crimsonBright font-bold">→</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs font-mono text-slate-200">
              <div className="flex items-center gap-2 bg-brand-deepBlue/80 px-3 py-1.5 border border-brand-borderMuted">
                <div className="w-16 h-8 bg-white overflow-hidden p-[1px] border-2 border-white/40 shadow-sm inline-block">
                  <UnionJackSvg />
                </div>
                <span className="font-black tracking-widest text-white">MADE IN GREAT BRITAIN</span>
              </div>
              <span aria-hidden="true">•</span>
              <span className="text-emerald-400 font-bold">100% INDEPENDENT</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="relative bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] p-8 md:p-10"
              data-purpose="festival-countdown-module"
            >
              <div className="absolute top-0 right-0 w-32 h-6 bg-white border-l-2 border-b-2 border-white overflow-hidden flex items-center justify-center">
                <StGeorgeCrossSvg />
              </div>

              <div className="flex items-center justify-between pb-6 border-b-2 border-brand-borderMuted">
                <div>
                  <span className="text-brand-crimsonBright text-xs font-headline font-black tracking-[0.25em] block">
                    {SHOW_EVENT_DATES
                      ? '// COUNTING DOWN TO GATES'
                      : '// LEICESTERSHIRE · 3-DAY GATHERING'}
                  </span>
                  <h3 className="font-headline text-3xl font-black tracking-wider text-white">
                    {SHOW_EVENT_DATES ? 'FESTIVAL COUNTDOWN' : 'FESTIVAL DETAILS'}
                  </h3>
                </div>
                <div className="w-12 h-12 bg-brand-deepBlue border-2 border-brand-borderMuted flex items-center justify-center text-brand-crimsonBright shrink-0">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    camping
                  </span>
                </div>
              </div>

              {SHOW_EVENT_DATES && (
                <div className="grid grid-cols-4 gap-2 my-8 text-center tabular-nums">
                  <div className="bg-brand-deepBlue border-2 border-brand-borderMuted p-3">
                    <div className="font-headline text-3xl sm:text-4xl xl:text-5xl text-white font-black tracking-tight">
                      {String(countdown.days).padStart(3, '0')}
                    </div>
                    <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-black mt-1">
                      DAYS
                    </div>
                  </div>
                  <div className="bg-brand-deepBlue border-2 border-brand-borderMuted p-3">
                    <div className="font-headline text-3xl sm:text-4xl xl:text-5xl text-brand-crimsonBright font-black tracking-tight">
                      {String(countdown.hours).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-black mt-1">
                      HRS
                    </div>
                  </div>
                  <div className="bg-brand-deepBlue border-2 border-brand-borderMuted p-3">
                    <div className="font-headline text-3xl sm:text-4xl xl:text-5xl text-white font-black tracking-tight">
                      {String(countdown.minutes).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-black mt-1">
                      MINS
                    </div>
                  </div>
                  <div className="bg-brand-deepBlue border-2 border-brand-borderMuted p-3">
                    <div className="font-headline text-3xl sm:text-4xl xl:text-5xl text-brand-crimsonBright font-black tracking-tight">
                      {String(countdown.seconds).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-black mt-1">
                      SECS
                    </div>
                  </div>
                </div>
              )}

              <div className={`space-y-3 font-mono text-xs text-slate-200 ${SHOW_EVENT_DATES ? '' : 'mt-6'}`}>
                <div className="flex justify-between py-1.5 border-b border-brand-borderMuted gap-2">
                  <span className="text-slate-400">FESTIVAL EDITION:</span>
                  <span className="font-bold text-white tracking-widest text-right">
                    SUMMER 2027 · LEICESTERSHIRE
                  </span>
                </div>
                {SHOW_EVENT_DATES && (
                  <div className="flex justify-between py-1.5 border-b border-brand-borderMuted gap-2">
                    <span className="text-slate-400">FESTIVAL DATES:</span>
                    <span className="font-bold text-white text-right">JULY 27 — AUG 2, 2027</span>
                  </div>
                )}
                <div className="flex justify-between py-1.5 border-b border-brand-borderMuted gap-2">
                  <span className="text-slate-400">VENUE GROUNDS:</span>
                  <span className="font-bold text-brand-crimsonBright text-right">
                    LEICESTERSHIRE [LE12]
                  </span>
                </div>
                <div className="flex justify-between py-1.5 gap-2">
                  <span className="text-slate-400">TICKET STATUS:</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5 text-right">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> TICKETS
                    AVAILABLE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
