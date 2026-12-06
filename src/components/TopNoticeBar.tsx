interface TopNoticeBarProps {
  allocationPct: number;
}

export function TopNoticeBar({ allocationPct }: TopNoticeBarProps) {
  return (
    <div
      className="bg-brand-deepBlue border-b-2 border-brand-red text-xs tracking-widest uppercase font-mono py-2.5 px-6 flex justify-between items-center z-50 relative"
      data-purpose="top-alert-banner"
    >
      <div className="container mx-auto flex justify-between items-center gap-4">
        <div className="flex items-center space-x-3">
          <span className="inline-block w-2.5 h-2.5 bg-brand-crimsonBright animate-ping shrink-0" />
          <span className="font-black text-brand-crimsonBright tracking-wider whitespace-nowrap">
            // OFFICIAL DIRECTIVE:
          </span>
          <span className="text-white font-bold hidden sm:inline">
            SECRET LEICESTERSHIRE GROUNDS — COORDINATES ISSUED T-48H
          </span>
          <span className="text-white font-bold sm:hidden">LEICESTERSHIRE GROUNDS (T-48H)</span>
        </div>
        <div className="hidden md:flex items-center space-x-6 text-xs text-slate-300 font-bold shrink-0">
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-emerald-400">●</span> CIPHER SECURED
          </span>
          <span className="whitespace-nowrap tabular-nums">
            // CITIZEN ALLOCATION: {allocationPct}% MOBILISED
          </span>
          <span className="text-brand-crimsonBright font-mono font-black whitespace-nowrap">
            [GB] MADE IN GREAT BRITAIN
          </span>
        </div>
      </div>
    </div>
  );
}
