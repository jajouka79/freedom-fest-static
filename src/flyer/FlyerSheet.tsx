import { Cake, Laugh, Mic, Music, PartyPopper, Tent } from 'lucide-react';
import glampingBellTentsImg from '../assets/images/glamping_bell_tents_1796793436990.jpg';
import { FestivalLogo, StGeorgeCrossSvg } from '../components/BritishFlags';
import { getFlyerRosterLayout } from './configMerge';
import { FLYER_CONTENT } from './flyerContent';
import { QrSvg } from './QrSvg';
import { FlyerConfig, FlyerPillarIcon } from './types';

interface FlyerSheetProps {
  config: FlyerConfig;
  side: 'front' | 'back';
}

function PillarIconSvg({ icon, index }: { icon?: FlyerPillarIcon; index: number }) {
  const cls = 'w-[5.8mm] h-[5.8mm]';
  const resolved: FlyerPillarIcon =
    icon ?? (index === 0 ? 'mic' : index === 1 ? 'music' : index === 2 ? 'laugh' : 'tent');
  if (resolved === 'mic') return <Mic className={cls} strokeWidth={2.2} aria-hidden="true" />;
  if (resolved === 'music') return <Music className={cls} strokeWidth={2.2} aria-hidden="true" />;
  if (resolved === 'laugh') return <Laugh className={cls} strokeWidth={2.2} aria-hidden="true" />;
  return <Tent className={cls} strokeWidth={2.2} aria-hidden="true" />;
}

export function FlyerSheet({ config, side }: FlyerSheetProps) {
  const isWhite = config.theme === 'print-white';
  const sheetDimClass = config.includeBleed ? 'w-[154mm] h-[216mm]' : 'w-[148mm] h-[210mm]';
  const logoHeightMm = Math.round((30 * config.logoScale) / 100);

  const renderMarksAndGuides = () => (
    <>
      {config.includeBleed && config.showCropMarks && (
        <div className="pointer-events-none absolute inset-0 z-40">
          <span className="absolute left-[3mm] top-0 h-[2.5mm] w-[0.25mm] bg-black/80" />
          <span className="absolute left-0 top-[3mm] h-[0.25mm] w-[2.5mm] bg-black/80" />
          <span className="absolute right-[3mm] top-0 h-[2.5mm] w-[0.25mm] bg-black/80" />
          <span className="absolute right-0 top-[3mm] h-[0.25mm] w-[2.5mm] bg-black/80" />
          <span className="absolute bottom-0 left-[3mm] h-[2.5mm] w-[0.25mm] bg-black/80" />
          <span className="absolute bottom-[3mm] left-0 h-[0.25mm] w-[2.5mm] bg-black/80" />
          <span className="absolute bottom-0 right-[3mm] h-[2.5mm] w-[0.25mm] bg-black/80" />
          <span className="absolute bottom-[3mm] right-0 h-[0.25mm] w-[2.5mm] bg-black/80" />
        </div>
      )}

      {config.showSafeGuides && (
        <div className="no-print pointer-events-none absolute inset-0 z-50">
          {config.includeBleed && (
            <div className="absolute inset-[3mm] border border-dashed border-cyan-400/90" />
          )}
          <div
            className={`absolute border border-dashed border-amber-400/90 ${
              config.includeBleed ? 'inset-[8mm]' : 'inset-[5mm]'
            }`}
          />
        </div>
      )}
    </>
  );

  const renderFront = () => (
    <div className="relative h-full w-full flex flex-col justify-between">
      {/* Main Front Content */}
      <div className="flex-1 flex flex-col justify-between px-[4.8mm] py-[3.2mm] gap-[1.8mm]">
        {/* Hero Centerpiece: BIG CENTRAL LOGO + Hero Slogan */}
        <div className="flex flex-col items-center text-center">
          <div
            className="flex items-center justify-center w-full"
            style={{ minHeight: `${Math.max(24, logoHeightMm)}mm` }}
          >
            <FestivalLogo
              className={`w-auto max-w-[132mm] object-contain mx-auto ${
                isWhite
                  ? 'drop-shadow-[0_3px_8px_rgba(1,26,83,0.35)]'
                  : 'drop-shadow-[0_6px_16px_rgba(0,11,38,0.9)]'
              }`}
              style={{ height: `${logoHeightMm}mm` }}
            />
          </div>

          <h1 className="mt-[3.8mm] font-headline font-black uppercase tracking-tight leading-[0.9] text-[20.5pt]">
            <span className={isWhite ? 'text-[#011A53]' : 'text-white'}>{config.heroLine1} </span>
            <span
              className="text-[#ff2a4b] inline-block"
              style={{
                textShadow: isWhite ? '1.5px 1.5px 0px #011A53' : '2px 2px 0px #ffffff',
              }}
            >
              {config.heroLine2}
            </span>{' '}
            <span
              className={`inline-block ${isWhite ? 'text-[#011A53]' : 'text-white'}`}
              style={{
                textShadow: '2px 2px 0px #C8102E',
              }}
            >
              {config.heroLine3}
            </span>
          </h1>
        </div>

        {/* Festival Dates Red Box */}
        <div className="bg-[#C8102E] border-2 border-white shadow-[4px_4px_0px_#000B26] px-[3mm] py-[1.6mm] text-center">
          <div
            className="font-headline font-black text-[14.5pt] tracking-wider uppercase text-white leading-none"
            style={{ textShadow: '2px 2px 0px #000B26' }}
          >
            {config.tickerDates}
          </div>
        </div>

        {/* Festival Intro Copy */}
        {config.backIntro && (
          <div className="flex flex-col items-center text-center">
            <p
              className={`font-body text-[12pt] leading-[1.18] w-full font-semibold ${
                isWhite ? 'text-[#011A53]' : 'text-white'
              }`}
              style={isWhite ? undefined : { textShadow: '1.5px 1.5px 0px #000B26' }}
            >
              {config.backIntro}
            </p>
          </div>
        )}

        {/* 4 Pillars 2x2 Grid matching PillarsSection.tsx */}
        <div className="grid grid-cols-2 gap-[1.6mm]">
          {config.pillars.slice(0, 4).map((pillar, idx) => {
            const isRed = pillar.accent === 'red';
            return (
              <div
                key={`${pillar.title}-${idx}`}
                className={`p-[1.6mm] border-2 flex items-start gap-[1.8mm] ${
                  isWhite ? 'bg-white border-[#011A53]' : 'bg-[#011A53] border-white'
                }`}
                style={{
                  boxShadow: isRed ? '3px 3px 0px #C8102E' : '3px 3px 0px #012169',
                }}
              >
                <div
                  className={`w-[8.8mm] h-[8.8mm] shrink-0 flex items-center justify-center border ${
                    isRed
                      ? 'bg-[#C8102E] text-white border-white'
                      : isWhite
                      ? 'bg-[#011A53] text-white border-[#C8102E]'
                      : 'bg-white text-[#011A53] border-[#C8102E]'
                  }`}
                >
                  <PillarIconSvg icon={pillar.icon} index={idx} />
                </div>
                <div className="min-w-0">
                  <div
                    className={`font-headline text-[10pt] font-black uppercase tracking-tight leading-[1.1] ${
                      isWhite ? 'text-[#011A53]' : 'text-white'
                    }`}
                  >
                    {pillar.title}
                  </div>
                  <p
                    className={`font-body text-[10pt] leading-[1.16] mt-[0.5mm] ${
                      isWhite ? 'text-slate-700' : 'text-slate-200'
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tickets & Glamping 3-Card Row matching TicketsSection.tsx */}
        <div className="grid grid-cols-3 gap-[1.6mm] items-stretch">
          {/* Card 1: Early Bird Weekend */}
          <div
            className="border-2 border-[#C8102E] bg-[#011A53] text-white p-[1.7mm] flex flex-col justify-between"
            style={{ boxShadow: '3px 3px 0px #C8102E' }}
          >
            <div>
              <div className="font-headline font-black text-[10pt] uppercase text-white leading-[1.08]">
                {config.earlyBirdTitle}
              </div>
              <div className="font-headline font-black text-[17.5pt] text-[#ff2a4b] leading-none my-[0.7mm] tabular-nums">
                {config.earlyBirdPrice}
              </div>
              <p className="font-body text-[10pt] text-slate-100 leading-[1.16]">
                {config.earlyBirdDetails}
              </p>
            </div>
          </div>

          {/* Card 2: Day Tickets */}
          <div
            className={`border-2 p-[1.7mm] flex flex-col justify-between ${
              isWhite
                ? 'bg-white border-[#011A53] text-[#011A53]'
                : 'bg-[#011A53] border-white/85 text-white'
            }`}
            style={{ boxShadow: '3px 3px 0px #000B26' }}
          >
            <div>
              <div className="font-headline font-black text-[10pt] uppercase leading-[1.08]">
                {config.dayTicketsTitle}
              </div>
              <div
                className={`font-headline font-black text-[16pt] leading-none my-[0.7mm] ${
                  isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'
                }`}
              >
                {config.dayTicketsPrice}
              </div>
              <p
                className={`font-body text-[10pt] leading-[1.16] ${
                  isWhite ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {config.dayTicketsDetails}
              </p>
            </div>
          </div>

          {/* Card 3: Glamping & Bell Tents */}
          <div
            className={`border-2 flex flex-col justify-between overflow-hidden ${
              isWhite
                ? 'bg-white border-[#011A53] text-[#011A53]'
                : 'bg-[#011A53] border-white/85 text-white'
            }`}
            style={{ boxShadow: '3px 3px 0px #000B26' }}
          >
            {config.showGlampingPhoto && (
              <div className="relative h-[14mm] w-full overflow-hidden border-b border-[#1a3b8b] bg-[#000B26] shrink-0">
                <img
                  src={glampingBellTentsImg}
                  alt="Canvas bell tents in a Leicestershire meadow"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_58%] filter grayscale contrast-125"
                />
              </div>
            )}
            <div className="p-[1.6mm] flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-1">
                  <span className="font-headline font-black text-[10pt] uppercase leading-[1.08]">
                    {config.glampingTitle}
                  </span>
                  <span
                    className={`font-headline font-black text-[10pt] shrink-0 ${
                      isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'
                    }`}
                  >
                    {config.glampingPrice}
                  </span>
                </div>
                <p
                  className={`font-body text-[10pt] leading-[1.16] mt-[0.6mm] ${
                    isWhite ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  {config.glampingDetails}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Reduced-width Website & Ticket QR Red Box + BSUK Logo */}
        <div className="flex items-center gap-[2.4mm]">
          <div
            className="flex-1 min-w-0 border-2 border-white bg-[#C8102E] text-white p-[1.8mm] flex items-center justify-between gap-[1.6mm]"
            style={{ boxShadow: '4px 4px 0px #000B26' }}
          >
            <div className="min-w-0 flex-1 flex flex-col justify-between">
              <div className="flex items-center">
                <span className="inline-flex items-center whitespace-nowrap shrink-0 bg-[#011A53] text-white border border-white font-headline font-black text-[10pt] uppercase tracking-[0.04em] leading-none px-[1.8mm] py-[0.75mm]">
                  {FLYER_CONTENT.front.dock.badgeLabel}
                </span>
              </div>
              <div className="font-headline font-black text-[12.2pt] uppercase tracking-tight leading-tight mt-[1mm] text-white whitespace-nowrap">
                {config.websiteUrl}
              </div>
              <div className="font-body text-[10pt] font-semibold leading-[1.15] mt-[0.7mm] text-white">
                {config.stallsNotice}{' '}
                <span className="font-bold underline decoration-white/80">{config.contactEmail}</span>
              </div>
            </div>

            <div className="w-[21mm] h-[21mm] bg-white p-[0.8mm] border-2 border-[#011A53] shrink-0">
              <QrSvg value={config.ticketUrl} darkColor="#011A53" lightColor="#FFFFFF" />
            </div>
          </div>

          <div className="w-[26mm] h-[26mm] shrink-0 flex items-center justify-center">
            <img
              src="/assets/aistudio/bsuk-logo_af350b62.png"
              alt="British Security UK"
              className={`w-full h-full object-contain ${
                isWhite
                  ? 'drop-shadow-[0_2px_6px_rgba(1,26,83,0.3)]'
                  : 'drop-shadow-[0_3px_8px_rgba(0,11,38,0.8)]'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderBack = () => {
    const rosterLayout = getFlyerRosterLayout(
      config.artistCards.length,
      config.speakerCards.length
    );
    const gridColsClass = rosterLayout.columns === 4 ? 'grid-cols-4' : 'grid-cols-3';
    const isNormal = rosterLayout.density === 'normal';
    const isBalanced = rosterLayout.density === 'balanced';

    const backContainerPad = isNormal
      ? 'px-[4.4mm] py-[4mm] gap-[2.8mm]'
      : isBalanced
      ? 'px-[4.2mm] py-[3.8mm] gap-[2.4mm]'
      : 'px-[4mm] py-[3.4mm] gap-[2.2mm]';
    const headerPad = isNormal ? 'pb-[2.2mm]' : isBalanced ? 'pb-[1.8mm]' : 'pb-[1.5mm]';
    const sectionHeaderMb = isNormal ? 'mb-[2mm]' : isBalanced ? 'mb-[1.6mm]' : 'mb-[1.4mm]';
    const cardGridGap = isNormal ? 'gap-[2mm]' : isBalanced ? 'gap-[1.7mm]' : 'gap-[1.5mm]';
    const cardPad = isNormal
      ? 'gap-[1.8mm] px-[1.5mm] py-[1.5mm]'
      : isBalanced
      ? 'gap-[1.6mm] px-[1.4mm] py-[1.4mm]'
      : 'gap-[1.3mm] px-[1.2mm] py-[1.2mm]';
    const artistThumbClass = isNormal
      ? 'w-[22mm] h-[22mm]'
      : isBalanced
      ? 'w-[20.5mm] h-[21.5mm]'
      : 'w-[15.5mm] h-[15.5mm]';
    const speakerThumbClass = isNormal
      ? 'w-[22mm] h-[23mm]'
      : isBalanced
      ? 'w-[20.5mm] h-[22mm]'
      : 'w-[15.5mm] h-[16mm]';
    const artistTitleClass = isNormal
      ? 'text-[9.5pt]'
      : isBalanced
      ? 'text-[9pt]'
      : 'text-[8pt]';
    const speakerTitleClass = isNormal
      ? 'text-[9.6pt]'
      : isBalanced
      ? 'text-[9pt]'
      : 'text-[8.2pt]';
    const subtitleTextClass = isNormal
      ? 'text-[9pt]'
      : isBalanced
      ? 'text-[9pt]'
      : 'text-[7.2pt]';

    return (
      <div className="relative h-full w-full flex flex-col justify-between">
        <div className={`flex-1 flex flex-col justify-between ${backContainerPad}`}>
          {/* Manifesto Header matching PillarsSection.tsx */}
          <div
            className={`${headerPad} border-b-2 ${
              isWhite ? 'border-[#011A53]/25' : 'border-[#1a3b8b]'
            }`}
          >
            <div
              className={`flex items-center justify-between gap-[2mm] ${
                isNormal ? 'mb-[3mm]' : isBalanced ? 'mb-[2.7mm]' : 'mb-[2.2mm]'
              }`}
            >
              <div
                className={`w-[11.5mm] h-[5.8mm] border overflow-hidden shrink-0 ${
                  isWhite ? 'border-[#011A53]' : 'border-white'
                }`}
              >
                <StGeorgeCrossSvg />
              </div>
              <span className="inline-flex items-center gap-[1.5mm] whitespace-nowrap shrink-0 bg-[#C8102E] text-white font-headline font-black text-[8pt] uppercase tracking-[0.06em] leading-none px-[2.2mm] py-[1mm] border border-white">
                <Cake className="w-[3.4mm] h-[3.4mm] shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>{config.backAnniversaryBadge}</span>
                <PartyPopper className="w-[3.4mm] h-[3.4mm] shrink-0" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div
                className={`w-[11.5mm] h-[5.8mm] border overflow-hidden shrink-0 ${
                  isWhite ? 'border-[#011A53]' : 'border-white'
                }`}
              >
                <StGeorgeCrossSvg />
              </div>
            </div>

            <h2
              className={`text-center font-headline font-black uppercase tracking-tight leading-[1.08] ${
                isNormal ? 'text-[15.5pt]' : 'text-[14.5pt]'
              } ${isWhite ? 'text-[#011A53]' : 'text-white'}`}
            >
              {config.backHeadlinePrefix}{' '}
              <span className="bg-[#C8102E] text-white px-[1.5mm] italic underline decoration-white whitespace-nowrap">
                {config.backHeadlineHighlight}
              </span>{' '}
              {config.backHeadlineSuffix}{' '}
              <span className={isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'}>
                {config.backHeadlineOutline}
              </span>
            </h2>
          </div>

          {/* Live Music Section — All Published Artists */}
          <div className="flex-1 flex flex-col justify-center">
            <div className={`flex items-center justify-between gap-2 ${sectionHeaderMb}`}>
              <div className="flex items-center gap-[2mm] min-w-0">
                <span className="inline-flex items-center whitespace-nowrap shrink-0 bg-[#C8102E] text-white font-headline font-black text-[8pt] uppercase tracking-[0.1em] leading-none px-[2.2mm] py-[0.8mm] border border-white">
                  {FLYER_CONTENT.back.artistsBadge}
                </span>
                <span
                  className={`font-headline font-black text-[11.5pt] uppercase tracking-tight whitespace-nowrap ${
                    isWhite ? 'text-[#011A53]' : 'text-white'
                  }`}
                >
                  {config.artistsHeading}
                </span>
              </div>
              <span
                className={`font-mono text-[8pt] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                  isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'
                }`}
              >
                {FLYER_CONTENT.back.moreToComeLabel}
              </span>
            </div>

            <div className={`grid ${gridColsClass} ${cardGridGap}`}>
              {config.artistCards.map((artist, idx) =>
                artist.imageUrl ? (
                  <div
                    key={artist.id}
                    className={`border-2 flex items-center ${cardPad} ${
                      isWhite ? 'bg-white border-[#011A53]' : 'bg-[#011A53] border-white'
                    }`}
                    style={{
                      boxShadow: idx % 2 === 0 ? '3px 3px 0px #C8102E' : '3px 3px 0px #000B26',
                    }}
                  >
                    <div
                      className={`${artistThumbClass} shrink-0 bg-[#000B26] overflow-hidden border border-white/30`}
                    >
                      <img
                        src={artist.imageUrl}
                        alt={artist.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full ${
                          artist.imageFitClass?.replace(/\bp-\d+\b/g, 'p-[0.8mm]') ?? 'object-cover'
                        } ${
                          artist.imagePositionClass ?? 'object-center'
                        } filter grayscale contrast-125`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`font-headline font-black ${artistTitleClass} uppercase leading-[1.08] ${
                          isWhite ? 'text-[#011A53]' : 'text-white'
                        }`}
                      >
                        {artist.title}
                      </div>
                      {artist.subtitle && (
                        <div
                          className={`font-mono ${subtitleTextClass} font-bold uppercase tracking-tight leading-[1.12] mt-[0.5mm] ${
                            isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'
                          }`}
                        >
                          {artist.subtitle}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div
                    key={artist.id}
                    className={`border-2 flex flex-col items-center justify-center text-center ${cardPad} ${
                      isWhite ? 'bg-white border-[#011A53]' : 'bg-[#011A53] border-white'
                    }`}
                    style={{
                      boxShadow: idx % 2 === 0 ? '3px 3px 0px #C8102E' : '3px 3px 0px #000B26',
                    }}
                  >
                    {artist.title && (
                      <div
                        className={`font-mono text-[9pt] font-bold uppercase tracking-tight leading-[1.15] ${
                          artist.subtitle
                            ? isWhite
                              ? 'text-[#C8102E]'
                              : 'text-[#ff2a4b]'
                            : isWhite
                            ? 'text-[#011A53]'
                            : 'text-white'
                        }`}
                      >
                        {artist.title}
                      </div>
                    )}
                    {artist.subtitle && (
                      <div
                        className={`font-headline font-black text-[9pt] uppercase leading-[1.18] ${
                          artist.title ? 'mt-[0.6mm]' : ''
                        } ${isWhite ? 'text-[#011A53]' : 'text-white'}`}
                      >
                        {artist.subtitle}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Speakers & Conversations Section — All Published Speakers */}
          <div className="flex-1 flex flex-col justify-center">
            <div className={`flex items-center justify-between gap-2 ${sectionHeaderMb}`}>
              <div className="flex items-center gap-[2mm] min-w-0">
                <span className="inline-flex items-center whitespace-nowrap shrink-0 bg-[#C8102E] text-white font-headline font-black text-[8pt] uppercase tracking-[0.1em] leading-none px-[2.2mm] py-[0.8mm] border border-white">
                  {FLYER_CONTENT.back.speakersBadge}
                </span>
                <span
                  className={`font-headline font-black text-[11.5pt] uppercase tracking-tight whitespace-nowrap ${
                    isWhite ? 'text-[#011A53]' : 'text-white'
                  }`}
                >
                  {config.speakersHeading}
                </span>
              </div>
              <span
                className={`font-mono text-[8pt] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                  isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'
                }`}
              >
                {FLYER_CONTENT.back.moreToComeLabel}
              </span>
            </div>

            <div className={`grid ${gridColsClass} ${cardGridGap}`}>
              {config.speakerCards.map((speaker, idx) =>
                speaker.imageUrl ? (
                  <div
                    key={speaker.id}
                    className={`border-2 flex items-center ${cardPad} ${
                      isWhite ? 'bg-white border-[#011A53]' : 'bg-[#011A53] border-white'
                    }`}
                    style={{
                      boxShadow: idx % 2 === 0 ? '3px 3px 0px #C8102E' : '3px 3px 0px #000B26',
                    }}
                  >
                    <div
                      className={`${speakerThumbClass} shrink-0 bg-[#000B26] overflow-hidden border border-white/30`}
                    >
                      <img
                        src={speaker.imageUrl}
                        alt={speaker.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          speaker.imagePositionClass ?? 'object-top'
                        } filter grayscale contrast-125`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`font-headline font-black ${speakerTitleClass} uppercase leading-[1.1] ${
                          isWhite ? 'text-[#011A53]' : 'text-white'
                        }`}
                      >
                        {speaker.title}
                      </div>
                      {speaker.subtitle && (
                        <div
                          className={`font-mono ${subtitleTextClass} font-bold uppercase tracking-tight leading-[1.12] mt-[0.5mm] ${
                            isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'
                          }`}
                        >
                          {speaker.subtitle}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div
                    key={speaker.id}
                    className={`border-2 flex flex-col items-center justify-center text-center ${cardPad} ${
                      isWhite ? 'bg-white border-[#011A53]' : 'bg-[#011A53] border-white'
                    }`}
                    style={{
                      boxShadow: idx % 2 === 0 ? '3px 3px 0px #C8102E' : '3px 3px 0px #000B26',
                    }}
                  >
                    {speaker.title && (
                      <div
                        className={`font-headline font-black ${speakerTitleClass} uppercase leading-[1.15] ${
                          isWhite ? 'text-[#011A53]' : 'text-white'
                        }`}
                      >
                        {speaker.title}
                      </div>
                    )}
                    {speaker.subtitle && (
                      <div
                        className={`font-mono ${subtitleTextClass} font-bold uppercase tracking-tight leading-[1.15] ${
                          speaker.title ? 'mt-[0.6mm]' : ''
                        } ${isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'}`}
                      >
                        {speaker.subtitle}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <article
      className={`a5-print-page relative overflow-hidden select-none shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${sheetDimClass} ${
        isWhite ? 'bg-white text-[#011A53]' : 'bg-[#0b2875] text-white'
      }`}
      aria-label={`${FLYER_CONTENT.brand.name} ${FLYER_CONTENT.brand.year} A5 Flyer ${side === 'front' ? 'Front' : 'Back'}`}
    >
      {/* Authentic Website Background Layers */}
      {!isWhite && side === 'front' && (
        <>
          <div className="absolute inset-0 union-jack-hero-bg pointer-events-none" />
          <div className="absolute inset-0 xgrid-overlay opacity-35 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 18%, rgba(200,16,46,0.22) 0%, rgba(1,26,83,0.12) 45%, rgba(0,11,38,0.68) 100%)',
            }}
          />
        </>
      )}

      {!isWhite && side === 'back' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, #09277d 0%, #011A53 55%, #000B26 100%)',
            }}
          />
          <div className="absolute inset-0 diagonal-bg pointer-events-none" />
        </>
      )}

      {isWhite && (
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #011A53 1px, transparent 1px), linear-gradient(to bottom, #011A53 1px, transparent 1px)',
            backgroundSize: '10mm 10mm',
          }}
        />
      )}

      {/* Trim container centered inside optional 3mm bleed */}
      <div className={`relative z-10 w-full h-full ${config.includeBleed ? 'p-[3mm]' : ''}`}>
        <div className="relative w-full h-full">{side === 'front' ? renderFront() : renderBack()}</div>
      </div>

      {renderMarksAndGuides()}
    </article>
  );
}
