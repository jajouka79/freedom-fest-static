import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FESTIVAL_UPDATES } from '../data/updates';

const TYPE_SPEED_MS = 35;
const HOLD_AFTER_TYPED_MS = 8000;

export function TopNoticeBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const count = FESTIVAL_UPDATES.length;

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 639px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMedia = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    syncMedia();
    mobileQuery.addEventListener('change', syncMedia);
    motionQuery.addEventListener('change', syncMedia);
    return () => {
      mobileQuery.removeEventListener('change', syncMedia);
      motionQuery.removeEventListener('change', syncMedia);
    };
  }, []);

  const current = count > 0 ? FESTIVAL_UPDATES[activeIndex % count] : null;
  const fullText = current ? (isMobile ? (current.shortText ?? current.text) : current.text) : '';

  useEffect(() => {
    if (!current) return;
    if (prefersReducedMotion) {
      setCharCount(fullText.length);
      return;
    }
    setCharCount(0);
  }, [activeIndex, fullText, prefersReducedMotion, current]);

  useEffect(() => {
    if (!current || count === 0) return;

    if (charCount < fullText.length) {
      const typeTimer = window.setTimeout(() => {
        setCharCount((prev) => Math.min(fullText.length, prev + 1));
      }, TYPE_SPEED_MS);
      return () => window.clearTimeout(typeTimer);
    }

    if (count <= 1 || isPaused) return;

    const holdTimer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, HOLD_AFTER_TYPED_MS);

    return () => window.clearTimeout(holdTimer);
  }, [charCount, fullText.length, count, isPaused, current]);

  if (!current) return null;

  const displayedText = fullText.slice(0, charCount);
  const isTyping = charCount < fullText.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  return (
    <div
      className="bg-brand-deepBlue border-b-2 border-brand-red text-xs tracking-widest uppercase font-mono py-2.5 px-8 sm:px-12 lg:px-16 flex justify-between items-center z-50 relative"
      data-purpose="top-alert-banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto flex justify-between items-center gap-4 min-w-0">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="inline-block w-2.5 h-2.5 bg-brand-crimsonBright animate-ping shrink-0" />
          <span className="font-black text-brand-crimsonBright tracking-wider whitespace-nowrap shrink-0">
            // FESTIVAL UPDATE:
          </span>

          <div className="min-w-0 flex-1 truncate">
            {current.href ? (
              <a
                href={current.href}
                className="text-white hover:text-brand-crimsonBright font-bold transition-colors truncate block"
              >
                <span>{displayedText}</span>
                {isTyping && (
                  <span
                    className="inline-block w-1.5 h-3.5 bg-brand-crimsonBright ml-0.5 align-middle"
                    aria-hidden="true"
                  />
                )}
              </a>
            ) : (
              <span className="text-white font-bold truncate block">
                <span>{displayedText}</span>
                {isTyping && (
                  <span
                    className="inline-block w-1.5 h-3.5 bg-brand-crimsonBright ml-0.5 align-middle"
                    aria-hidden="true"
                  />
                )}
              </span>
            )}
          </div>

          {count > 1 && (
            <div className="flex items-center gap-1 shrink-0 ml-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous festival update"
                className="p-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] text-slate-400 font-bold tabular-nums px-0.5">
                {activeIndex + 1}/{count}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next festival update"
                className="p-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="hidden md:flex items-center space-x-6 text-xs text-slate-300 font-bold shrink-0">
          <span className="text-brand-crimsonBright font-mono font-black whitespace-nowrap">
            [GB] CELEBRATING BRITISH LIBERTY
          </span>
        </div>
      </div>
    </div>
  );
}
