import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StGeorgeCrossSvg } from './BritishFlags';
import { EMAIL_MAX_LENGTH, EMAIL_MIN_LENGTH, EMAIL_REGEX, saveNewsletterEmail } from '../firebase';

const TARGET_EVENT_TIMESTAMP = new Date('2027-07-30T12:00:00+01:00').getTime();

function getCountdownParts() {
  const diffMs = Math.max(0, TARGET_EVENT_TIMESTAMP - Date.now());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

interface HeroSectionProps {
  onTicketsClick: () => void;
}

export function HeroSection({ onTicketsClick }: HeroSectionProps) {
  const [countdown, setCountdown] = useState(getCountdownParts);
  const [signupEmail, setSignupEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signupError, setSignupError] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const handleTopSignupSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = signupEmail.trim().toLowerCase();
    if (
      trimmed.length < EMAIL_MIN_LENGTH ||
      trimmed.length > EMAIL_MAX_LENGTH ||
      !EMAIL_REGEX.test(trimmed)
    ) {
      setSignupError('Please enter a valid email address.');
      return;
    }

    setSignupError(null);
    setIsSubmitting(true);
    try {
      await saveNewsletterEmail(trimmed, 'newsletter');
      setSubmittedEmail(trimmed);
      setSignupEmail('');
    } catch {
      setSignupError('Unable to save your email right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pt-2 lg:pt-4">
          <div className="inline-flex items-center bg-brand-red text-white text-xs md:text-sm font-headline font-black tracking-widest uppercase px-4 py-1.5 border-2 border-white shadow-[4px_4px_0px_#000]">
            MUSIC, COMMUNITY &amp; LIBERTY // LEICESTERSHIRE
          </div>
          <button
            type="button"
            onClick={onTicketsClick}
            className="bg-brand-red hover:bg-brand-crimsonBright text-white font-headline text-xs sm:text-sm font-black tracking-widest px-6 sm:px-8 py-2.5 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-all transform hover:-translate-y-0.5 whitespace-nowrap cursor-pointer text-center"
          >
            GET TICKETS
          </button>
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

            <div className="space-y-4 font-body text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed border-l-4 border-brand-red pl-5 font-medium bg-brand-navy/60 backdrop-blur-sm p-4 border border-brand-borderMuted">
              <p>
                Freedom Fest is an independent festival in the heart of Leicestershire, celebrating
                Britain&apos;s heritage as a cradle of freedom and individual liberty. Now entering
                its fifth year, it brings together people who value truth, integrity, freedom of
                thought and individual sovereignty.
              </p>
              <p>
                Through inspiring speakers, thought-provoking talks, workshops, live music and
                comedy, Freedom Fest provides a platform for independent voices, honest debate and
                informed discussion about the challenges facing our nation and the wider Western
                world.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div
              className="relative bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] p-8 md:p-10"
              data-purpose="festival-countdown-module"
            >
              <div className="absolute top-0 right-0 w-32 h-6 bg-white border-l-2 border-b-2 border-white overflow-hidden flex items-center justify-center">
                <StGeorgeCrossSvg />
              </div>

              <div className="pb-6 border-b-2 border-brand-borderMuted pt-2">
                <span className="text-brand-crimsonBright text-xs font-headline font-bold tracking-[0.2em] uppercase block mb-1.5">
                  Leicestershire · 3-Day Weekend
                </span>
                <h3 className="font-headline text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight [text-wrap:balance]">
                  30 JULY – 1 AUGUST 2027
                </h3>
              </div>

              <div className="grid grid-cols-[1.25fr_1fr_1fr_1fr] gap-2 my-6 text-center tabular-nums">
                <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-1.5 py-3 min-w-0">
                  <div className="font-headline text-xl sm:text-2xl xl:text-[28px] text-white font-black tracking-tight leading-none">
                    {String(countdown.days).padStart(3, '0')}
                  </div>
                  <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-bold mt-1.5">
                    DAYS
                  </div>
                </div>
                <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-1.5 py-3 min-w-0">
                  <div className="font-headline text-xl sm:text-2xl xl:text-[28px] text-brand-crimsonBright font-black tracking-tight leading-none">
                    {String(countdown.hours).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-bold mt-1.5">
                    HRS
                  </div>
                </div>
                <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-1.5 py-3 min-w-0">
                  <div className="font-headline text-xl sm:text-2xl xl:text-[28px] text-white font-black tracking-tight leading-none">
                    {String(countdown.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-bold mt-1.5">
                    MINS
                  </div>
                </div>
                <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-1.5 py-3 min-w-0">
                  <div className="font-headline text-xl sm:text-2xl xl:text-[28px] text-brand-crimsonBright font-black tracking-tight leading-none">
                    {String(countdown.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-label text-slate-300 uppercase tracking-widest font-bold mt-1.5">
                    SECS
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-baseline justify-between py-2 border-b border-brand-borderMuted gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400 shrink-0">
                    Included
                  </span>
                  <span className="font-body font-semibold text-white text-right">
                    Camping, licensed bar &amp; free parking
                  </span>
                </div>
                <div className="flex items-baseline justify-between pt-2 gap-4 tabular-nums">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400 shrink-0">
                    Early Bird
                  </span>
                  <span className="font-headline font-black text-lg text-white text-right">
                    <span className="text-brand-crimsonBright">£64</span> Weekend Pass
                  </span>
                </div>
              </div>
            </div>

            <div
              className="bg-brand-red border-4 border-white shadow-[10px_10px_0px_0px_#000B26] p-6"
              data-purpose="hero-newsletter-enlistment"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="bg-brand-deepBlue px-2.5 py-0.5 text-white font-headline font-black text-[10px] uppercase tracking-widest border border-white">
                  FESTIVAL UPDATES
                </span>
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-none mt-2">
                STAY IN THE LOOP
              </h3>
              <p className="font-body text-xs sm:text-sm text-white/95 mt-1.5 font-medium">
                Lineup drops, arrival directions, and community news straight to your inbox.
              </p>

              {submittedEmail ? (
                <div className="mt-4 bg-brand-deepBlue border-2 border-white p-4">
                  <div className="flex items-center gap-2 text-emerald-400 font-headline font-black text-xs uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>WELCOME TO FREEDOM FEST</span>
                  </div>
                  <p className="font-mono text-xs text-slate-200 mt-1 break-all">
                    {submittedEmail} added to our update list.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="mt-2 text-[11px] font-headline font-bold uppercase tracking-widest text-brand-crimsonBright hover:text-white underline cursor-pointer"
                  >
                    ADD ANOTHER ADDRESS
                  </button>
                </div>
              ) : (
                <form onSubmit={handleTopSignupSubmit} noValidate className="mt-4 space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      className="flex-1 min-w-0 bg-brand-deepBlue border-2 border-white px-4 py-3 text-white font-headline text-sm focus:outline-none placeholder:text-slate-400 uppercase font-bold"
                      placeholder="ENTER YOUR EMAIL..."
                      type="email"
                      maxLength={EMAIL_MAX_LENGTH}
                      value={signupEmail}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        setSignupEmail(e.target.value);
                        if (signupError) setSignupError(null);
                      }}
                      aria-label="Email address for Freedom Fest updates"
                      required
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-white hover:bg-brand-deepBlue hover:text-white text-brand-red font-headline font-black text-xs sm:text-sm tracking-widest px-5 py-3 uppercase border-2 border-white whitespace-nowrap transition-colors shadow-[3px_3px_0px_#000B26] cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting ? 'SAVING...' : 'JOIN LIST'}
                    </button>
                  </div>
                  {signupError && (
                    <p className="font-mono text-xs bg-brand-deepBlue text-white px-3 py-1.5 border border-white">
                      {signupError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
