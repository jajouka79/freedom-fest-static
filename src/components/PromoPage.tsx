import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Ticket,
} from 'lucide-react';
import { EVENT_CONTENT } from '../data/eventContent';
import { ArtistDetailProfile } from '../data/types';
import { getProfilePath } from './ProfileDetailPage';

const EARLY_BIRD_FLYER_ASSETS = {
  pdf: {
    title: 'Early Bird Flyer — Print-Ready PDF',
    subtitle: 'Double-sided A5 (Front & Back) · Ready for print or sharing',
    href: 'https://freedom-fest-2027.s3.eu-west-2.amazonaws.com/freedom-fest-2027-early-bird-a5-flyer.pdf',
    downloadName: 'freedom-fest-2027-early-bird-a5-flyer.pdf',
  },
  jpegs: [
    {
      id: 'flyer-front',
      label: 'Front (JPG)',
      description: 'Event dates, highlights, early bird ticket pricing & QR code',
      href: 'https://freedom-fest-2027.s3.eu-west-2.amazonaws.com/freedom-fest-2027-early-bird-front.jpg',
      downloadName: 'freedom-fest-2027-early-bird-front.jpg',
      alt: 'Freedom Fest 2027 Early Bird Flyer — Front',
    },
    {
      id: 'flyer-back',
      label: 'Back (JPG)',
      description: 'Confirmed live artists, guest speakers & Sunday morning prayers',
      href: 'https://freedom-fest-2027.s3.eu-west-2.amazonaws.com/freedom-fest-2027-early-bird-back.jpg',
      downloadName: 'freedom-fest-2027-early-bird-back.jpg',
      alt: 'Freedom Fest 2027 Early Bird Flyer — Back',
    },
  ],
} as const;

interface PromoPageProps {
  artists: ArtistDetailProfile[];
  speakers: ArtistDetailProfile[];
  onBackHome: () => void;
  onNavigateProfile: (profile: ArtistDetailProfile) => void;
}

function getSupportCode(profile: ArtistDetailProfile): string {
  if (profile.promoCode && profile.promoCode.trim()) {
    return profile.promoCode.trim().toLowerCase();
  }
  return profile.id.replace(/[^a-z0-9]/gi, '').toLowerCase();
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '0';
    helper.style.left = '0';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.focus();
    helper.select();
    helper.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  } catch {
    return false;
  }
}

interface CodeCardProps {
  profile: ArtistDetailProfile;
  copiedCode: string | null;
  onCopy: (code: string) => void;
  onNavigateProfile: (profile: ArtistDetailProfile) => void;
}

function SupportCodeCard({
  profile,
  copiedCode,
  onCopy,
  onNavigateProfile,
}: CodeCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const code = getSupportCode(profile);
  const isCopied = copiedCode === code;
  const profilePath = getProfilePath(profile);

  return (
    <div className="bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white transition-colors p-4 sm:p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <a
            href={profilePath}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigateProfile(profile);
            }}
            className="w-14 h-14 shrink-0 overflow-hidden border-2 border-white/80 bg-slate-950 block"
            aria-label={`View ${profile.title} profile`}
          >
            {imgFailed ? (
              <div className="w-full h-full bg-brand-navy flex items-center justify-center font-headline text-sm font-black text-white">
                {profile.title.slice(0, 2).toUpperCase()}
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
          </a>

          <div className="min-w-0 flex-1">
            <a
              href={profilePath}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigateProfile(profile);
              }}
              className="font-headline text-lg font-black uppercase tracking-tight text-white hover:text-brand-crimsonBright transition-colors leading-tight block"
            >
              {profile.title}
            </a>
            {(profile.alias || profile.roleTag) && (
              <p className="font-mono text-[11px] text-slate-300 uppercase tracking-wide mt-0.5 leading-snug">
                {profile.alias || profile.roleTag}
              </p>
            )}
          </div>
        </div>

        {profile.promoQrUrl && !qrFailed && (
          <div className="shrink-0 flex flex-col items-center gap-1.5">
            <a
              href={profile.promoQrUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Open ${profile.title} QR code`}
              aria-label={`Open ${profile.title} QR code`}
              className="block bg-white p-2 border-2 border-white shadow-[3px_3px_0px_#000B26] hover:border-brand-crimsonBright transition-colors"
            >
              <img
                src={profile.promoQrUrl}
                alt={`QR code for ${profile.title} (${code})`}
                referrerPolicy="no-referrer"
                onError={() => setQrFailed(true)}
                className="w-20 h-20 sm:w-24 sm:h-24 block [image-rendering:pixelated]"
              />
            </a>
            <a
              href={profile.promoQrUrl}
              download={`${code}-qr.png`}
              aria-label={`Download QR code for ${profile.title}`}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200 hover:text-white transition-colors"
            >
              <Download className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Save QR</span>
            </a>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-brand-navy border border-brand-borderMuted px-3.5 py-2.5">
        <code className="font-mono text-sm font-bold text-white tracking-wide select-all break-all">
          {code}
        </code>
        <button
          type="button"
          onClick={() => onCopy(code)}
          aria-label={`Copy code ${code} for ${profile.title}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-headline text-xs font-black uppercase tracking-wider border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isCopied
              ? 'bg-emerald-600 border-emerald-300 text-white'
              : 'bg-brand-red hover:bg-brand-crimsonBright border-white text-white'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function PromoPage({
  artists,
  speakers,
  onBackHome,
  onNavigateProfile,
}: PromoPageProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [checkoutUrl, setCheckoutUrl] = useState<string>(EVENT_CONTENT.tickets.checkoutUrl);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    let active = true;
    fetch('/api/tickettailor/tickets')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        const liveUrl = payload?.eventUrl || payload?.tiers?.[0]?.checkoutUrl;
        if (active && typeof liveUrl === 'string' && /^https?:\/\/.+\..+/i.test(liveUrl)) {
          setCheckoutUrl(liveUrl);
        }
      })
      .catch(() => {
        // Keep default Ticket Tailor checkoutUrl fallback
      });
    return () => {
      active = false;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyCode = async (code: string) => {
    const ok = await copyTextToClipboard(code);
    if (!ok) return;
    setCopiedCode(code);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedCode(null);
    }, 2200);
  };

  return (
    <section
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-brand-royalDeep via-brand-navy to-brand-royalDeep relative min-h-[70vh]"
      aria-labelledby="promo-page-title"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 xl:px-32 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 bg-brand-deepBlue hover:bg-brand-red text-white font-headline font-black text-xs tracking-widest px-5 py-3 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Freedom Fest</span>
          </a>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
            <span className="text-brand-crimsonBright font-black uppercase">Promo Kit</span>
            <span aria-hidden="true">·</span>
            <span>Early Bird Flyer</span>
            <span aria-hidden="true">·</span>
            <span>Support Codes</span>
          </div>
        </div>

        <div className="max-w-3xl">
          <h1
            id="promo-page-title"
            className="font-headline text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-none [text-wrap:balance]"
          >
            SPREAD THE WORD
          </h1>
          <p className="font-body text-base text-slate-200 mt-4 leading-relaxed">
            Download the official Freedom Fest 2027 Early Bird Flyer to print or share online, and
            use an artist or speaker support code on Ticket Tailor when booking your tickets.
          </p>
        </div>

        {/* Section 1: Early Bird Flyer */}
        <article
          className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E]"
          aria-labelledby="early-bird-flyer-heading"
        >
          <div className="p-6 sm:p-10 lg:p-12 space-y-8">
            <div className="pb-6 border-b-2 border-brand-borderMuted">
              <p className="font-mono text-xs font-black tracking-widest uppercase text-brand-crimsonBright mb-2">
                01. Official Downloads
              </p>
              <h2
                id="early-bird-flyer-heading"
                className="font-headline text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none"
              >
                EARLY BIRD FLYER
              </h2>
              <p className="font-body text-sm sm:text-base text-slate-200 mt-3 max-w-2xl leading-relaxed">
                Grab the full double-sided A5 PDF for printing or local handouts, or download the
                front and back JPEG images to post across social media and group chats.
              </p>
            </div>

            {/* PDF Download Banner */}
            <div className="bg-brand-deepBlue border-2 border-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 bg-brand-red border-2 border-white flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline text-xl font-black uppercase tracking-tight text-white">
                    {EARLY_BIRD_FLYER_ASSETS.pdf.title}
                  </h3>
                  <p className="font-body text-sm text-slate-300 mt-1">
                    {EARLY_BIRD_FLYER_ASSETS.pdf.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={EARLY_BIRD_FLYER_ASSETS.pdf.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-brand-navy hover:bg-brand-royalVibrant border-2 border-brand-borderMuted hover:border-white text-white font-headline font-black text-xs uppercase tracking-widest transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={EARLY_BIRD_FLYER_ASSETS.pdf.href}
                  download={EARLY_BIRD_FLYER_ASSETS.pdf.downloadName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-red hover:bg-brand-crimsonBright border-2 border-white text-white font-headline font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_#000B26] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

            {/* JPEG Front & Back Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {EARLY_BIRD_FLYER_ASSETS.jpegs.map((flyer) => (
                <div
                  key={flyer.id}
                  className="bg-brand-deepBlue border-2 border-brand-borderMuted flex flex-col justify-between"
                >
                  <div className="p-4 sm:p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-xl font-black uppercase tracking-tight text-white">
                        {flyer.label}
                      </h3>
                      <span className="font-mono text-xs text-slate-300 uppercase">
                        High-Res Image
                      </span>
                    </div>

                    <a
                      href={flyer.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block aspect-[148/210] w-full bg-slate-950 border-2 border-white/80 hover:border-white overflow-hidden transition-colors"
                    >
                      {failedImages[flyer.id] ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center text-slate-300">
                          <ImageIcon className="w-8 h-8 text-brand-crimsonBright" aria-hidden="true" />
                          <span className="font-headline text-sm font-black uppercase text-white">
                            {flyer.label}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={flyer.href}
                          alt={flyer.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [flyer.id]: true }))
                          }
                          className="w-full h-full object-contain bg-brand-deepBlue"
                        />
                      )}
                    </a>

                    <p className="font-body text-sm text-slate-300 leading-relaxed">
                      {flyer.description}
                    </p>
                  </div>

                  <div className="px-4 sm:px-5 pb-5 pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={flyer.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-navy hover:bg-brand-royalVibrant border-2 border-brand-borderMuted hover:border-white text-white font-headline font-black text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>View JPG</span>
                    </a>
                    <a
                      href={flyer.href}
                      download={flyer.downloadName}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-red hover:bg-brand-crimsonBright border-2 border-white text-white font-headline font-black text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Download JPG</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Section 2: Artists & Speakers Codes */}
        <article
          className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E]"
          aria-labelledby="support-codes-heading"
        >
          <div className="p-6 sm:p-10 lg:p-12 space-y-10">
            <div className="pb-6 border-b-2 border-brand-borderMuted flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs font-black tracking-widest uppercase text-brand-crimsonBright">
                  02. Support Independent Voices
                </p>
                <h2
                  id="support-codes-heading"
                  className="font-headline text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none"
                >
                  ARTISTS &amp; SPEAKERS CODES
                </h2>
                <p className="font-body text-sm sm:text-base text-slate-200 leading-relaxed">
                  Use one of the codes below when booking your tickets to directly support your
                  favourite artist or speaker. Every time a code is used, your booking is credited
                  to that artist or speaker—helping reward the independent musicians, performers,
                  and voices spreading the word about Freedom Fest 2027.
                </p>
                <p className="font-body text-sm sm:text-base text-white font-medium leading-relaxed">
                  How to use: Scan your chosen artist or speaker&apos;s QR code directly, or click{' '}
                  <span className="font-bold">Copy Code</span>, head to our official Ticket Tailor
                  ticket page, and enter the code into the promo / voucher code box on the Ticket
                  Tailor checkout screen before completing your order.
                </p>
              </div>

              {checkoutUrl ? (
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-xs tracking-widest px-6 py-3.5 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-colors whitespace-nowrap shrink-0"
                >
                  <Ticket className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Go to Ticket Tailor Checkout</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-xs tracking-widest px-6 py-3.5 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Ticket className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ticket Tailor Checkout Coming Soon</span>
                </button>
              )}
            </div>

            {/* Guest Speakers Codes */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-headline text-2xl font-black uppercase tracking-tight text-white">
                  GUEST SPEAKERS
                </h3>
                <span className="font-mono text-xs text-slate-300 tabular-nums">
                  {speakers.length} codes
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {speakers.map((speaker) => (
                  <SupportCodeCard
                    key={speaker.id}
                    profile={speaker}
                    copiedCode={copiedCode}
                    onCopy={(code) => void handleCopyCode(code)}
                    onNavigateProfile={onNavigateProfile}
                  />
                ))}
              </div>
            </div>

            {/* Live Artists Codes */}
            <div className="space-y-4 pt-4 border-t-2 border-brand-borderMuted">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-headline text-2xl font-black uppercase tracking-tight text-white">
                  LIVE ARTISTS
                </h3>
                <span className="font-mono text-xs text-slate-300 tabular-nums">
                  {artists.length} codes
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {artists.map((artist) => (
                  <SupportCodeCard
                    key={artist.id}
                    profile={artist}
                    copiedCode={copiedCode}
                    onCopy={(code) => void handleCopyCode(code)}
                    onNavigateProfile={onNavigateProfile}
                  />
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
