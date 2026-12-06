import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { FULL_ROSTER } from '../data/festivalData';
import { StGeorgeCrossSvg } from './BritishFlags';

interface RosterDossierModalProps {
  isOpen: boolean;
  initialFilter: string;
  onClose: () => void;
}

const DOSSIER_FILTERS = [
  'ALL',
  'Keynote & Debate',
  'Music',
  'Comedy',
  'FRI 12 JUL',
  'SAT 13 JUL',
  'SUN 14 JUL',
];

export function RosterDossierModal({ isOpen, initialFilter, onClose }: RosterDossierModalProps) {
  const [activeFilter, setActiveFilter] = useState<string>(initialFilter || 'ALL');

  useEffect(() => {
    setActiveFilter(initialFilter || 'ALL');
  }, [initialFilter, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered =
    activeFilter === 'ALL'
      ? FULL_ROSTER
      : FULL_ROSTER.filter(
          (item) => item.discipline === activeFilter || item.day === activeFilter
        );

  const handleDownloadDossier = () => {
    const lines = [
      'FREEDOM FEST 2024 — OFFICIAL MAIN STAGE ROSTER DOSSIER (PHASE 01)',
      'SECRET GROUNDS, LE12 6TF SECTOR — LEICESTERSHIRE (SINGLE STAGE)',
      '=================================================================',
      '',
      ...FULL_ROSTER.map(
        (entry) =>
          `[${entry.day} // ${entry.time}] ${entry.name}\nStage: ${entry.stage} | Discipline: ${entry.discipline} | Status: ${entry.status}\n${entry.summary}\n`
      ),
      'Plus 35+ additional bands, speakers, and late-night guests disclosed via Signal Dispatch at T-48H.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'freedom-fest-2024-roster-dossier.txt';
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
      aria-labelledby="roster-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brand-navy border-4 border-white shadow-[12px_12px_0px_0px_#C8102E] w-full max-w-4xl relative my-8">
        <div className="h-2.5 w-full bg-white overflow-hidden">
          <StGeorgeCrossSvg thin />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-5 border-b-2 border-brand-borderMuted">
            <div>
              <span className="text-brand-crimsonBright text-xs font-mono font-black tracking-widest uppercase block">
                // SINGLE MAIN STAGE · PHASE 01 TIMETABLE
              </span>
              <h3
                id="roster-modal-title"
                className="font-headline text-2xl sm:text-4xl font-black text-white uppercase mt-1"
              >
                MAIN STAGE ROSTER DOSSIER
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close roster dossier"
              className="p-2 bg-brand-deepBlue border-2 border-brand-borderMuted hover:border-white text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 py-5 border-b-2 border-brand-borderMuted">
            {DOSSIER_FILTERS.map((filterOption) => {
              const active = activeFilter === filterOption;
              return (
                <button
                  key={filterOption}
                  type="button"
                  onClick={() => setActiveFilter(filterOption)}
                  className={`px-3 py-1.5 font-headline font-black text-xs uppercase tracking-wider border-2 transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-brand-red text-white border-white'
                      : 'bg-brand-deepBlue text-slate-300 border-brand-borderMuted hover:border-white'
                  }`}
                >
                  {filterOption}
                </button>
              );
            })}
          </div>

          <div className="max-h-[50vh] overflow-y-auto divide-y divide-brand-borderMuted pr-1">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                    <span className="bg-brand-deepBlue border border-brand-borderMuted px-2 py-0.5 text-white font-bold">
                      {entry.day}
                    </span>
                    <span className="text-brand-crimsonBright font-black">{entry.time}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-200 font-bold">{entry.stage}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-400">{entry.discipline}</span>
                  </div>
                  <h4 className="font-headline text-xl font-black text-white uppercase mt-1.5">
                    {entry.name}
                  </h4>
                  <p className="font-body text-xs text-slate-300 mt-1">{entry.summary}</p>
                </div>
                <span
                  className={`font-mono text-xs font-black uppercase whitespace-nowrap shrink-0 px-3 py-1 border ${
                    entry.status === 'CONFIRMED' || entry.status === 'BOOKED'
                      ? 'border-emerald-400/50 text-emerald-400 bg-brand-deepBlue'
                      : entry.status === 'ENCRYPTED GUEST'
                        ? 'border-brand-crimsonBright text-brand-crimsonBright bg-brand-deepBlue'
                        : 'border-white/50 text-white bg-brand-deepBlue'
                  }`}
                >
                  {entry.status}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t-2 border-brand-borderMuted flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-slate-300">
              SHOWING {filtered.length} OF {FULL_ROSTER.length} MAIN STAGE SLOTS (35+ TOTAL)
            </span>
            <button
              type="button"
              onClick={handleDownloadDossier}
              className="inline-flex items-center gap-2 bg-white hover:bg-brand-red text-brand-royal hover:text-white font-headline font-black text-xs tracking-widest px-6 py-3 uppercase border-2 border-white shadow-[4px_4px_0px_#C8102E] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD DOSSIER FILE</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
