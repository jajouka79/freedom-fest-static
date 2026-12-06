import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MapPin, X } from 'lucide-react';
import { StGeorgeCrossSvg } from './BritishFlags';

interface CoordinatesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CoordinatesModal({ isOpen, onClose }: CoordinatesModalProps) {
  const [email, setEmail] = useState('');
  const [signalHandle, setSignalHandle] = useState('');
  const [arrivalMode, setArrivalMode] = useState('Rail Shuttle (Loughborough)');
  const [error, setError] = useState<string | null>(null);
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('ENTER A VALID EMAIL FOR ENCRYPTED ROUTE DISCLOSURE.');
      return;
    }
    setError(null);
    setRegistered(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deepBlue/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coords-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] w-full max-w-lg relative">
        <div className="h-2.5 w-full bg-white overflow-hidden">
          <StGeorgeCrossSvg thin />
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-brand-borderMuted">
            <div>
              <span className="text-brand-crimsonBright text-xs font-mono font-black tracking-widest uppercase block">
                // SECTOR LE12 6TF DISPATCH
              </span>
              <h3
                id="coords-modal-title"
                className="font-headline text-2xl font-black text-white uppercase mt-1"
              >
                COORDINATE REGISTRATION
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close coordinate registration"
              className="p-2 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {registered ? (
            <div className="pt-6 space-y-5">
              <div className="bg-brand-deepBlue border-2 border-emerald-400 p-5">
                <div className="flex items-center gap-2.5 text-emerald-400 font-headline font-black text-base uppercase">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>ROUTE DISPATCH QUEUED</span>
                </div>
                <p className="font-body text-xs text-slate-200 mt-2 leading-relaxed">
                  Exact what3words gate coordinates and QR rendezvous passes for{' '}
                  <strong className="text-white">LA Field Grounds (Wymeswold Lane)</strong> will be
                  transmitted to <strong className="text-white">{email}</strong> at T-48H.
                </p>
                <div className="mt-3 pt-3 border-t border-brand-borderMuted font-mono text-[11px] text-slate-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-crimsonBright shrink-0" />
                  <span>ARRIVAL MODE: {arrivalMode.toUpperCase()}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRegistered(false);
                  onClose();
                }}
                className="w-full py-3.5 bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-sm uppercase tracking-widest border-2 border-white cursor-pointer"
              >
                RETURN TO GROUNDS BRIEFING
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="coord-email"
                  className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2"
                >
                  EMAIL ADDRESS
                </label>
                <input
                  id="coord-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="CITIZEN@DOMAIN.CO.UK"
                  className="w-full bg-brand-deepBlue border-2 border-brand-borderMuted focus:border-white px-4 py-3 text-white font-headline text-sm font-bold placeholder:text-slate-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="coord-signal"
                  className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2"
                >
                  SIGNAL HANDLE (OPTIONAL)
                </label>
                <input
                  id="coord-signal"
                  type="text"
                  value={signalHandle}
                  onChange={(e) => setSignalHandle(e.target.value)}
                  placeholder="@HANDLE OR +44..."
                  className="w-full bg-brand-deepBlue border-2 border-brand-borderMuted focus:border-white px-4 py-3 text-white font-headline text-sm font-bold placeholder:text-slate-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="coord-arrival"
                  className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2"
                >
                  TRANSIT MODE
                </label>
                <select
                  id="coord-arrival"
                  value={arrivalMode}
                  onChange={(e) => setArrivalMode(e.target.value)}
                  className="w-full bg-brand-deepBlue border-2 border-brand-borderMuted text-white font-headline font-bold text-sm px-4 py-3 focus:outline-none focus:border-white"
                >
                  <option value="Rail Shuttle (Loughborough)">Rail Shuttle (Loughborough)</option>
                  <option value="Private Vehicle (Meadow Parking)">
                    Private Vehicle (Meadow Parking)
                  </option>
                  <option value="Regional Patriot Coach">Regional Patriot Coach</option>
                </select>
              </div>
              {error && (
                <div className="bg-brand-red/20 border-2 border-brand-crimsonBright px-4 py-2 font-mono text-xs text-white font-bold">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black py-4 uppercase tracking-widest text-sm border-2 border-white shadow-[4px_4px_0px_#000B26] cursor-pointer"
              >
                CONFIRM T-48H COORDINATE DISPATCH
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
