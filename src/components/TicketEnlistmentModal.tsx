import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download, X } from 'lucide-react';
import { TICKET_TIERS, TicketTier } from '../data/festivalData';
import { StGeorgeCrossSvg } from './BritishFlags';

interface TicketEnlistmentModalProps {
  isOpen: boolean;
  initialTier: TicketTier;
  onClose: () => void;
  onPassIssued: () => void;
}

type PaymentRail = 'billetto' | 'card' | 'lightning' | 'gate-cash';
type DaySelection =
  | 'Tuesday 27 July 2027'
  | 'Wednesday 28 July 2027'
  | 'Thursday 29 July 2027'
  | 'Friday 30 July 2027'
  | 'Saturday 31 July 2027'
  | 'Sunday 1 August 2027'
  | 'Monday 2 August 2027';

export function TicketEnlistmentModal({
  isOpen,
  initialTier,
  onClose,
  onPassIssued,
}: TicketEnlistmentModalProps) {
  const [selectedTierId, setSelectedTierId] = useState<TicketTier['id']>(initialTier.id);
  const [quantity, setQuantity] = useState(1);
  const [selectedDay, setSelectedDay] = useState<DaySelection>('Saturday 31 July 2027');
  const [paymentRail, setPaymentRail] = useState<PaymentRail>('card');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [issuedPassCode, setIssuedPassCode] = useState<string | null>(null);

  useEffect(() => {
    setSelectedTierId(initialTier.id);
    setIssuedPassCode(null);
    setError(null);
  }, [initialTier, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeTier = TICKET_TIERS.find((t) => t.id === selectedTierId) ?? TICKET_TIERS[1];
  const totalGbp = activeTier.price * quantity;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your name for the guest list.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for your pass and arrival details.');
      return;
    }
    setError(null);
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setIssuedPassCode(`FF24-LE12-${randomNum}`);
    onPassIssued();
  };

  const handleDownloadPass = () => {
    if (!issuedPassCode) return;
    const content = [
      'FREEDOM FEST 2027 — FESTIVAL PASS RECEIPT',
      '=========================================',
      `PASS REFERENCE: ${issuedPassCode}`,
      `PASS TYPE: ${activeTier.name} (${activeTier.tierLabel})`,
      `QUANTITY: ${quantity}`,
      activeTier.id === 'day-rebel'
        ? `DAY ACCESS: ${selectedDay}`
        : 'ACCESS: FULL 3 DAYS (JULY 27 – AUG 2, 2027)',
      `GUEST NAME: ${fullName.trim().toUpperCase()}`,
      `EMAIL: ${email.trim()}`,
      `PAYMENT METHOD: ${paymentRail.toUpperCase()}`,
      `TOTAL: £${totalGbp} INC. VAT`,
      'VENUE: WYMESWOLD LANE, LE12 6TF — LEICESTERSHIRE',
      'NOTE: Gate arrival directions and what3words pin sent 48H before opening.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${issuedPassCode.toLowerCase()}-festival-pass.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deepBlue/85 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] w-full max-w-2xl relative my-8">
        <div className="h-2.5 w-full bg-white overflow-hidden">
          <StGeorgeCrossSvg thin />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-brand-borderMuted">
            <div>
              <span className="text-brand-crimsonBright text-xs font-mono font-black tracking-widest uppercase block">
                // FREEDOM FEST 2027 · LEICESTERSHIRE
              </span>
              <h3
                id="ticket-modal-title"
                className="font-headline text-2xl sm:text-3xl font-black text-white uppercase mt-1"
              >
                {issuedPassCode ? 'FESTIVAL PASS RESERVED' : 'RESERVE YOUR FESTIVAL PASS'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ticket modal"
              className="p-2 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {issuedPassCode ? (
            <div className="pt-6 space-y-6">
              <div className="bg-brand-deepBlue border-2 border-emerald-400 p-6">
                <div className="flex items-center gap-3 text-emerald-400 font-headline font-black text-lg uppercase">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <span>RESERVATION CONFIRMED · SEE YOU IN LEICESTERSHIRE</span>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs tabular-nums">
                  <div className="border border-brand-borderMuted p-3 bg-brand-navy">
                    <span className="text-slate-400 block">PASS REFERENCE</span>
                    <span className="text-white font-black text-base">{issuedPassCode}</span>
                  </div>
                  <div className="border border-brand-borderMuted p-3 bg-brand-navy">
                    <span className="text-slate-400 block">PASS TYPE</span>
                    <span className="text-brand-crimsonBright font-black text-base">
                      {quantity} × {activeTier.name}
                    </span>
                  </div>
                  <div className="border border-brand-borderMuted p-3 bg-brand-navy">
                    <span className="text-slate-400 block">GUEST NAME</span>
                    <span className="text-white font-bold uppercase">{fullName}</span>
                  </div>
                  <div className="border border-brand-borderMuted p-3 bg-brand-navy">
                    <span className="text-slate-400 block">PAYMENT METHOD</span>
                    <span className="text-white font-bold uppercase">
                      £{totalGbp} ({paymentRail.toUpperCase()})
                    </span>
                  </div>
                </div>
                <p className="font-body text-xs text-slate-300 mt-4 leading-relaxed">
                  Your confirmation has been prepared for{' '}
                  <strong className="text-white">{email}</strong>. Gate directions and what3words
                  arrival details will be sent 48 hours before gates open on July 27, 2027.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPass}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-sm tracking-widest py-4 px-8 sm:px-12 lg:px-16 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>DOWNLOAD PASS RECEIPT</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-brand-deepBlue hover:bg-white hover:text-brand-navy text-white font-headline font-black text-sm tracking-widest py-4 px-8 sm:px-12 lg:px-16 uppercase border-2 border-brand-borderMuted cursor-pointer transition-colors"
                >
                  DONE
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
              <div>
                <label className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2">
                  SELECT PASS TYPE
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TICKET_TIERS.map((tier) => {
                    const selected = tier.id === selectedTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`p-3 text-left border-2 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-brand-red border-white text-white shadow-[4px_4px_0px_#000B26]'
                            : 'bg-brand-deepBlue border-brand-borderMuted text-slate-300 hover:border-white'
                        }`}
                      >
                        <div className="font-headline font-black text-xs uppercase">{tier.name}</div>
                        <div className="font-headline font-black text-xl mt-1 tabular-nums">
                          £{tier.price}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2">
                    QUANTITY
                  </label>
                  <div className="flex items-center border-2 border-brand-borderMuted bg-brand-deepBlue">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-4 py-3 font-headline font-black text-lg text-white hover:bg-brand-red transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center font-headline font-black text-lg text-white tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(6, q + 1))}
                      className="px-4 py-3 font-headline font-black text-lg text-white hover:bg-brand-red transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                {activeTier.id === 'day-rebel' ? (
                  <div>
                    <label
                      htmlFor="day-select"
                      className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2"
                    >
                      SELECT DAY
                    </label>
                    <select
                      id="day-select"
                      value={selectedDay}
                      onChange={(e) => setSelectedDay(e.target.value as DaySelection)}
                      className="w-full bg-brand-deepBlue border-2 border-brand-borderMuted text-white font-headline font-bold text-sm px-4 py-3.5 focus:outline-none focus:border-white"
                    >
                      <option value="Tuesday 27 July 2027">Tuesday 27 July 2027</option>
                      <option value="Wednesday 28 July 2027">Wednesday 28 July 2027</option>
                      <option value="Thursday 29 July 2027">Thursday 29 July 2027</option>
                      <option value="Friday 30 July 2027">Friday 30 July 2027</option>
                      <option value="Saturday 31 July 2027">Saturday 31 July 2027</option>
                      <option value="Sunday 1 August 2027">Sunday 1 August 2027</option>
                      <option value="Monday 2 August 2027">Monday 2 August 2027</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2">
                      FESTIVAL DATES
                    </label>
                    <div className="bg-brand-deepBlue border-2 border-brand-borderMuted px-4 py-3.5 font-mono text-xs text-slate-200 font-bold">
                      JULY 27 — AUG 2, 2027 (FULL 3 DAYS)
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2">
                  PAYMENT METHOD
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'billetto', label: 'BILLETTO' },
                    { id: 'card', label: 'DEBIT / CARD' },
                    { id: 'lightning', label: 'LIGHTNING' },
                    { id: 'gate-cash', label: 'AT THE GATE' },
                  ].map((rail) => (
                    <button
                      key={rail.id}
                      type="button"
                      onClick={() => setPaymentRail(rail.id as PaymentRail)}
                      className={`py-2.5 px-2 font-headline font-black text-xs uppercase border-2 transition-colors cursor-pointer text-center ${
                        paymentRail === rail.id
                          ? 'bg-white text-brand-navy border-white'
                          : 'bg-brand-deepBlue text-slate-300 border-brand-borderMuted hover:border-white'
                      }`}
                    >
                      {rail.label}
                    </button>
                  ))}
                </div>
                {paymentRail === 'billetto' && (
                  <p className="mt-2 font-mono text-[11px] text-emerald-300 bg-emerald-950/40 border border-emerald-500/40 p-2">
                    Official tickets powered securely via Billetto. Verified digital barcodes & entry passes delivered to your email.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="attendee-name"
                    className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2"
                  >
                    GUEST NAME
                  </label>
                  <input
                    id="attendee-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="YOUR FULL NAME"
                    className="w-full bg-brand-deepBlue border-2 border-brand-borderMuted focus:border-white px-4 py-3 text-white font-headline text-sm font-bold placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="attendee-email"
                    className="block font-headline text-xs font-black uppercase tracking-widest text-slate-300 mb-2"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="attendee-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="YOU@EXAMPLE.CO.UK"
                    className="w-full bg-brand-deepBlue border-2 border-brand-borderMuted focus:border-white px-4 py-3 text-white font-headline text-sm font-bold placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-brand-red/20 border-2 border-brand-crimsonBright px-4 py-2.5 font-mono text-xs text-white font-bold">
                  {error}
                </div>
              )}

              <div className="pt-4 border-t-2 border-brand-borderMuted flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="tabular-nums">
                  <span className="font-mono text-xs text-slate-400 block">TOTAL</span>
                  <span className="font-headline text-3xl font-black text-white">£{totalGbp}</span>
                  <span className="font-mono text-xs text-slate-400 ml-1">INC. VAT</span>
                </div>
                <button
                  type="submit"
                  className="bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-sm tracking-widest px-8 py-4 uppercase border-2 border-white shadow-[4px_4px_0px_#000B26] cursor-pointer"
                >
                  CONFIRM RESERVATION
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
