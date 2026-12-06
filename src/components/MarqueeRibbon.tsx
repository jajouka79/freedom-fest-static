const TICKER_ITEMS = [
  'CLAIM THE NARRATIVE',
  'JULY 12-14, 2024',
  'SECRET GROUNDS, LEICESTERSHIRE',
  'NO COMPROMISE. NO PERMISSION.',
  'COOL BRITANNIA REDEFINED',
  'CLAIM THE NARRATIVE',
  'JULY 12-14, 2024',
  'SECRET GROUNDS, LEICESTERSHIRE',
  'NO COMPROMISE. NO PERMISSION.',
];

export function MarqueeRibbon() {
  return (
    <div
      className="relative overflow-hidden bg-brand-red border-y-4 border-white py-3.5 font-headline font-black text-lg md:text-xl tracking-wider text-white shadow-xl z-30"
      data-purpose="hazard-ticker-strip"
    >
      <div className="whitespace-nowrap flex space-x-8 animate-marquee uppercase">
        {[0, 1].map((dupIdx) => (
          <span key={dupIdx} className="inline-flex items-center space-x-6" aria-hidden={dupIdx === 1}>
            {TICKER_ITEMS.map((item, idx) => (
              <span key={`${dupIdx}-${idx}`} className="inline-flex items-center space-x-6">
                <span>{item}</span>
                {idx < TICKER_ITEMS.length - 1 && <span className="text-white text-base">■</span>}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
