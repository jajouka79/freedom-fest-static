import { useEffect, useState } from 'react';
import { Lock, Ticket, X } from 'lucide-react';
import { StGeorgeCrossSvg } from './BritishFlags';

interface BillettoCheckoutModalProps {
  isOpen: boolean;
  embedUrl: string;
  ticketName?: string;
  onClose: () => void;
}

export function BillettoCheckoutModal({
  isOpen,
  embedUrl,
  ticketName,
  onClose,
}: BillettoCheckoutModalProps) {
  const [loading, setLoading] = useState(true);
  const [iframeHeight, setIframeHeight] = useState(560);

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    setIframeHeight(560);
  }, [isOpen, embedUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleMessage = (event: MessageEvent) => {
      if (!event.origin.includes('billetto')) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'widget/resize' && data.payload?.height) {
        const parsed = parseInt(String(data.payload.height), 10);
        if (!Number.isNaN(parsed) && parsed > 200) {
          setIframeHeight(Math.max(460, parsed + 24));
        }
      } else if (data.type === 'widget/hide' || data.type === 'widget/escape') {
        onClose();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-brand-deepBlue/85 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="billetto-checkout-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] w-full max-w-3xl relative my-auto">
        <div className="h-2.5 w-full bg-white overflow-hidden">
          <StGeorgeCrossSvg thin />
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-brand-borderMuted">
            <div>
              <span className="text-brand-crimsonBright text-xs font-mono font-black tracking-widest uppercase block">
                // FREEDOM FEST 2027 · SECURE IN-SITE CHECKOUT
              </span>
              <h3
                id="billetto-checkout-title"
                className="font-headline text-2xl sm:text-3xl font-black text-white uppercase mt-1 flex items-center gap-2.5"
              >
                <Ticket className="w-6 h-6 text-brand-crimsonBright shrink-0" />
                <span>{ticketName || 'BUY YOUR TICKETS'}</span>
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ticket checkout"
              className="p-2 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 relative bg-gray-900 border-2 border-brand-borderMuted overflow-hidden">
            {loading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-brand-deepBlue/95 p-6 text-center">
                <div className="w-8 h-8 border-4 border-white/20 border-t-brand-crimsonBright rounded-full animate-spin mb-3" />
                <p className="font-mono text-xs uppercase tracking-widest text-slate-300">
                  Loading Billetto secure ticket checkout...
                </p>
              </div>
            )}

            <iframe
              src={embedUrl}
              title="Freedom Fest 2027 Ticket Checkout"
              allow="payment *"
              allowFullScreen
              onLoad={() => setLoading(false)}
              style={{ height: `${iframeHeight}px` }}
              className="w-full min-h-[480px] border-0 bg-gray-900 block"
            />
          </div>

          <div className="mt-4 pt-3 border-t border-brand-borderMuted/60 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <Lock className="w-3.5 h-3.5" />
              <span>Encrypted checkout powered by Billetto UK</span>
            </span>
            <span>Instant digital tickets &amp; barcodes emailed upon completion</span>
          </div>
        </div>
      </div>
    </div>
  );
}
