import { useState } from 'react';
import { LOGO_IMAGE_URL } from '../data/branding';

export function UnionJackSvg({ className = 'w-full h-full object-cover' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 30" aria-hidden="true">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

export function StGeorgeCrossSvg({
  className = 'w-full h-full object-cover',
  thin = false,
}: {
  className?: string;
  thin?: boolean;
}) {
  if (thin) {
    return (
      <svg className={className} viewBox="0 0 60 6" preserveAspectRatio="none" aria-hidden="true">
        <rect fill="#ffffff" height="6" width="60" />
        <rect fill="#C8102E" height="6" width="3" x="28.5" />
        <rect fill="#C8102E" height="2" width="60" y="2" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 60 30" aria-hidden="true">
      <rect fill="#ffffff" height="30" width="60" />
      <rect fill="#C8102E" height="30" width="10" x="25" />
      <rect fill="#C8102E" height="10" width="60" y="10" />
    </svg>
  );
}

export function FestivalLogo({
  className = 'w-auto object-contain h-24 md:h-36',
  style,
}: {
  className?: string;
  style?: import('react').CSSProperties;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-4 py-3 bg-brand-navy border-2 border-white shadow-[4px_4px_0px_#C8102E]">
        <div className="w-8 h-5 border border-white overflow-hidden shrink-0">
          <StGeorgeCrossSvg />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-headline font-black text-lg md:text-2xl tracking-tight text-white uppercase">
            FREEDOM FEST
          </span>
          <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-brand-crimsonBright uppercase">
            MUSIC, COMMUNITY &amp; LIBERTY
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={LOGO_IMAGE_URL}
      alt="Freedom Fest - Music, Community & British Liberty"
      className={className}
      style={style}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
    />
  );
}
