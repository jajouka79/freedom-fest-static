import { FormEvent, useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { FestivalLogo } from './BritishFlags';

const DEFAULT_ACCESS_HASH = 321508407;
export const ACCESS_STORAGE_KEY = 'ff24_access_unlocked_v2';

function hashAccessCode(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getExpectedHash(): number {
  return DEFAULT_ACCESS_HASH;
}

interface AccessGateProps {
  onUnlock: () => void;
}

export function AccessGate({ onUnlock }: AccessGateProps) {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = code.trim();
    if (!cleaned) {
      setError('Enter the access code to continue.');
      return;
    }
    if (hashAccessCode(cleaned) === getExpectedHash()) {
      setError(null);
      try {
        window.sessionStorage.setItem(ACCESS_STORAGE_KEY, '1');
      } catch {
        // Ignore storage restriction errors in sandboxed contexts
      }
      onUnlock();
      return;
    }
    setError('Invalid access code. Please try again.');
    setCode('');
  };

  return (
    <div className="min-h-screen union-jack-hero-bg text-white font-body antialiased flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-red/30 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-brand-royalVibrant/50 blur-[160px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] relative z-10">
        <div className="p-8 sm:p-10">
          <div className="flex justify-center mb-6">
            <FestivalLogo className="w-auto object-contain h-24 sm:h-28" />
          </div>

          <div className="text-center">
            <p className="font-mono text-xs font-black tracking-widest uppercase text-brand-crimsonBright mb-2">
              WEBSITE UNDER DEVELOPMENT · COMING SOON
            </p>
            <h1 className="font-headline text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none [text-wrap:balance]">
              LAUNCHING SOON
            </h1>
            <p className="font-body text-sm text-slate-200 mt-3 leading-relaxed">
              Our new Freedom Fest 2027 website is currently under development. Please check back
              soon for full festival details, lineup announcements, and tickets.
            </p>
          </div>

          <div className="mt-7 pt-6 border-t-2 border-brand-borderMuted">
            <div className="flex items-center justify-center gap-2 text-slate-300 font-mono text-xs font-bold tracking-widest uppercase">
              <Lock className="w-3.5 h-3.5 text-brand-crimsonBright" aria-hidden="true" />
              <span>PREVIEW ACCESS CODE</span>
            </div>
            <p className="font-body text-xs text-slate-400 text-center mt-1.5">
              Have an access code? Enter it below to preview the site.
            </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label htmlFor="site-access-code" className="sr-only">
                Access Code
              </label>
              <div className="relative">
                <input
                  id="site-access-code"
                  type={showCode ? 'text' : 'password'}
                  inputMode="numeric"
                  autoComplete="off"
                  autoFocus
                  maxLength={32}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="••••"
                  className="w-full bg-brand-deepBlue border-2 border-brand-borderMuted focus:border-white px-4 py-4 pr-12 text-center text-white font-headline text-2xl font-black tracking-[0.5em] placeholder:text-slate-500 focus:outline-none tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => setShowCode((prev) => !prev)}
                  aria-label={showCode ? 'Hide access code' : 'Show access code'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="bg-brand-red/20 border-2 border-brand-crimsonBright px-4 py-2.5 font-mono text-xs text-white font-bold text-center"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-sm tracking-widest py-4 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] transition-colors cursor-pointer"
            >
              UNLOCK SITE
            </button>
          </form>
          </div>
        </div>
      </div>
    </div>
  );
}
