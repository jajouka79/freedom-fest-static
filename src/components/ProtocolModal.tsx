import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PROTOCOL_DOCUMENTS, ProtocolDocument } from '../data/festivalData';
import { StGeorgeCrossSvg } from './BritishFlags';

interface ProtocolModalProps {
  docId: ProtocolDocument['id'] | null;
  onClose: () => void;
}

export function ProtocolModal({ docId, onClose }: ProtocolModalProps) {
  useEffect(() => {
    if (!docId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [docId, onClose]);

  if (!docId) return null;
  const doc = PROTOCOL_DOCUMENTS[docId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deepBlue/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="protocol-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] w-full max-w-xl relative">
        <div className="h-2.5 w-full bg-white overflow-hidden">
          <StGeorgeCrossSvg thin />
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-brand-borderMuted">
            <div>
              <span className="text-brand-crimsonBright text-xs font-mono font-black tracking-widest uppercase block">
                // {doc.kicker}
              </span>
              <h3
                id="protocol-modal-title"
                className="font-headline text-2xl sm:text-3xl font-black text-white uppercase mt-1"
              >
                {doc.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close protocol reader"
              className="p-2 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 space-y-5">
            {doc.sections.map((section) => (
              <div key={section.heading} className="bg-brand-deepBlue border border-brand-borderMuted p-4">
                <h4 className="font-headline text-sm font-black uppercase tracking-wider text-white">
                  {section.heading}
                </h4>
                <p className="font-body text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3.5 bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-sm uppercase tracking-widest border-2 border-white cursor-pointer"
          >
            ACKNOWLEDGE &amp; CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
