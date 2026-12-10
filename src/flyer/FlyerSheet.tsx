import { Laugh, Mic, Music, Tent } from 'lucide-react';
import glampingBellTentsImg from '../assets/images/glamping_bell_tents_1796793436990.jpg';
import { FestivalLogo, StGeorgeCrossSvg } from '../components/BritishFlags';
import { EVENT_CONTENT } from '../data/eventContent';
import { getFlyerRosterLayout } from './configMerge';
import { PUBLISHED_ARTISTS, PUBLISHED_SPEAKERS } from './presets';
import { QrSvg } from './QrSvg';
import { FlyerConfig } from './types';

interface FlyerSheetProps {
  config: FlyerConfig;
  side: 'front' | 'back';
}

function PillarIconSvg({ index }: { index: number }) {
  const cls = 'w-[3.4mm] h-[3.4mm]';
  if (index === 0) return <Mic className={cls} aria-hidden="true" />;
  if (index === 1) return <Music className={cls} aria-hidden="true" />;
  if (index === 2) return <Laugh className={cls} aria-hidden="true" />;
  return <Tent className={cls} aria-hidden="true" />;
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
      <div className="flex-1 flex flex-col justify-between px-[5.5mm] py-[3mm] gap-[1.5mm]">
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

        {/* Signature Red Date & Venue Ribbon matching MarqueeRibbon.tsx */}
        <div className="bg-[#C8102E] border-2 border-white shadow-[4px_4px_0px_#000B26] px-[3mm] py-[2mm] text-center">
          <div className="font-headline font-black text-[14.5pt] tracking-wider uppercase text-white leading-none">
            {config.tickerDates}
          </div>
          <div className="mt-[1mm] font-mono text-[7.3pt] font-bold uppercase tracking-[0.04em] text-white leading-tight">
            {config.tickerVenue} <span className="mx-[0.8mm]">■</span> {config.tickerTagline}
          </div>
        </div>

        {/* Festival Intro Copy */}
        <div className="flex flex-col items-center text-center">
          <p
            className={`font-body text-[10pt] leading-[1.24] w-full font-semibold ${
              isWhite ? 'text-[#011A53]' : 'text-white'
            }`}
          >
            {config.heroIntro}
          </p>

          {config.backIntro && (
            <p
              className={`mt-[1mm] font-body text-[10pt] leading-[1.24] w-full font-medium ${
                isWhite ? 'text-slate-700' : 'text-slate-100'
              }`}
            >
              {config.backIntro}
            </p>
          )}
        </div>

        {/* 4 Pillars 2x2 Grid matching PillarsSection.tsx */}
        <div className="grid grid-cols-2 gap-[1.7mm]">
          {config.pillars.slice(0, 4).map((pillar, idx) => {
            const isRed = pillar.accent === 'red';
            return (
              <div
                key={`${pillar.title}-${idx}`}
                className={`p-[1.8mm] border-2 flex items-start gap-[1.8mm] ${
                  isWhite ? 'bg-white border-[#011A53]' : 'bg-[#011A53] border-white'
                }`}
                style={{
                  boxShadow: isRed ? '3px 3px 0px #C8102E' : '3px 3px 0px #012169',
                }}
              >
                <div
                  className={`w-[6mm] h-[6mm] shrink-0 flex items-center justify-center border ${
                    isRed
                      ? 'bg-[#C8102E] text-white border-white'
                      : isWhite
                      ? 'bg-[#011A53] text-white border-[#C8102E]'
                      : 'bg-white text-[#011A53] border-[#C8102E]'
                  }`}
                >
                  <PillarIconSvg index={idx} />
                </div>
                <div className="min-w-0">
                  <div
                    className={`font-headline text-[9pt] font-black uppercase tracking-wide leading-tight ${
                      isWhite ? 'text-[#011A53]' : 'text-white'
                    }`}
                  >
                    {pillar.title}
                  </div>
                  <p
                    className={`font-body text-[7.7pt] leading-[1.28] mt-[0.5mm] ${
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
        <div className="grid grid-cols-3 gap-[1.8mm] items-stretch">
          {/* Card 1: Early Bird Weekend */}
          <div
            className="border-2 border-[#C8102E] bg-[#011A53] text-white p-[1.9mm] flex flex-col justify-between"
            style={{ boxShadow: '3px 3px 0px #C8102E' }}
          >
            <div>
              <div className="font-headline font-black text-[8.6pt] uppercase text-white leading-tight">
                {config.earlyBirdTitle}
              </div>
              <div className="font-headline font-black text-[17.5pt] text-[#ff2a4b] leading-none my-[0.7mm] tabular-nums">
                {config.earlyBirdPrice}
              </div>
              <p className="font-body text-[7.5pt] text-slate-100 leading-[1.24]">
                {config.earlyBirdDetails}
              </p>
            </div>
          </div>

          {/* Card 2: Day Tickets */}
          <div
            className={`border-2 p-[1.9mm] flex flex-col justify-between ${
              isWhite
                ? 'bg-white border-[#011A53] text-[#011A53]'
                : 'bg-[#011A53] border-white/85 text-white'
            }`}
            style={{ boxShadow: '3px 3px 0px #000B26' }}
          >
            <div>
              <div className="font-headline font-black text-[8.6pt] uppercase leading-tight">
                {config.dayTicketsTitle}
              </div>
              <div
                className={`font-headline font-black text-[16pt] leading-none my-[0.7mm] ${
                  isWhite ? 'text-[#C8102E]' : 'text-slate-100'
                }`}
              >
                {config.dayTicketsPrice}
              </div>
              <p
                className={`font-body text-[7.5pt] leading-[1.24] ${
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
              <div className="relative h-[9.2mm] w-full overflow-hidden border-b border-[#1a3b8b] bg-[#000B26] shrink-0">
                <img
                  src={glampingBellTentsImg}
                  alt="Canvas bell tents in a Leicestershire meadow"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter grayscale contrast-125"
                />
              </div>
            )}
            <div className="p-[1.8mm] flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-1">
                  <span className="font-headline font-black text-[8.4pt] uppercase leading-tight">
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
                  className={`font-body text-[7.4pt] leading-[1.26] mt-[0.7mm] ${
                    isWhite ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  {config.glampingDetails}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Prominent Website & Ticket QR Dock */}
        <div
          className={`border-2 p-[2.5mm] flex items-center justify-between gap-[2.5mm] ${
            isWhite
              ? 'bg-[#011A53] border-[#011A53] text-white'
              : 'bg-white border-white text-[#011A53]'
          }`}
          style={{ boxShadow: '4px 4px 0px #C8102E' }}
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-[1.8mm]">
              <span className="inline-flex items-center whitespace-nowrap shrink-0 bg-[#C8102E] text-white font-headline font-black text-[7.4pt] uppercase tracking-[0.1em] leading-none px-[1.8mm] py-[0.75mm]">
                TICKETS &amp; INFO
              </span>
              <span
                className={`font-mono text-[7.4pt] font-bold uppercase tracking-wide whitespace-nowrap ${
                  isWhite ? 'text-slate-200' : 'text-[#011A53]'
                }`}
              >
                {config.earlyBirdPrice} EARLY BIRD WEEKEND
              </span>
            </div>
            <div
              className={`font-headline font-black text-[12.2pt] uppercase tracking-tight leading-tight mt-[1mm] whitespace-nowrap ${
                isWhite ? 'text-white' : 'text-[#011A53]'
              }`}
            >
              {config.websiteUrl}
            </div>
            <div
              className={`font-mono text-[7.3pt] font-bold mt-[0.6mm] whitespace-nowrap ${
                isWhite ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {config.stallsNotice} <span className="text-[#C8102E]">{config.contactEmail}</span>
            </div>
          </div>

          <div className="flex items-center gap-[1.8mm] shrink-0">
            <div className="text-right">
              <div className="font-headline font-black text-[7.5pt] uppercase tracking-wide text-[#C8102E] leading-tight whitespace-nowrap">
                {config.qrCaption}
              </div>
              <div
                className={`font-mono text-[7pt] font-bold uppercase mt-[0.4mm] whitespace-nowrap ${
                  isWhite ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                BILLETTO UK
              </div>
            </div>
            <div className="w-[15.5mm] h-[15.5mm] bg-white p-[0.6mm] border-2 border-[#011A53] shrink-0">
              <QrSvg value={config.ticketUrl} darkColor="#011A53" lightColor="#FFFFFF" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBack = () => {
    const rosterLayout = getFlyerRosterLayout(
      PUBLISHED_ARTISTS.length,
      PUBLISHED_SPEAKERS.length
    );
    const gridColsClass = rosterLayout.columns === 4 ? 'grid-cols-4' : 'grid-cols-3';
    const isNormal = rosterLayout.density === 'normal';
    const isBalanced = rosterLayout.density === 'balanced';

    const backContainerPad = isNormal
      ? 'px-[6mm] py-[5.2mm] gap-[4.2mm]'
      : isBalanced
      ? 'px-[5.5mm] py-[4.8mm] gap-[3.8mm]'
      : 'px-[5mm] py-[4mm] gap-[2.8mm]';
    const headerPad = isNormal ? 'pb-[2.8mm]' : isBalanced ? 'pb-[2.4mm]' : 'pb-[1.8mm]';
    const sectionHeaderMb = isNormal ? 'mb-[2.6mm]' : isBalanced ? 'mb-[2.2mm]' : 'mb-[1.6mm]';
    const cardGridGap = isNormal ? 'gap-[2.6mm]' : isBalanced ? 'gap-[2.3mm]' : 'gap-[1.7mm]';
    const cardPad = isNormal
      ? 'gap-[2.2mm] p-[2mm]'
      : isBalanced
      ? 'gap-[2mm] p-[1.75mm]'
      : 'gap-[1.5mm] p-[1.3mm]';
    const artistThumbClass = isNormal
      ? 'w-[19.5mm] h-[19.5mm]'
      : isBalanced
      ? 'w-[17.5mm] h-[17.5mm]'
      : 'w-[13.5mm] h-[13.5mm]';
    const speakerThumbClass = isNormal
      ? 'w-[19.5mm] h-[20.5mm]'
      : isBalanced
      ? 'w-[17.5mm] h-[18mm]'
      : 'w-[13.5mm] h-[14mm]';
    const artistTitleClass = isNormal
      ? 'text-[9.2pt]'
      : isBalanced
      ? 'text-[8.6pt]'
      : 'text-[7.6pt]';
    const speakerTitleClass = isNormal
      ? 'text-[9.6pt]'
      : isBalanced
      ? 'text-[9pt]'
      : 'text-[7.8pt]';
    const subtitleTextClass = isNormal
      ? 'text-[7.7pt]'
      : isBalanced
      ? 'text-[7.2pt]'
      : 'text-[6.6pt]';

    return (
      <div className="relative h-full w-full flex flex-col justify-between">
        <div className={`flex-1 flex flex-col justify-between ${backContainerPad}`}>
          {/* Manifesto Header matching PillarsSection.tsx */}
          <div
            className={`${headerPad} border-b-2 ${
              isWhite ? 'border-[#011A53]/25' : 'border-[#1a3b8b]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-[1.6mm]">
              <div className="flex items-center gap-[2mm] shrink-0">
                <span className="inline-flex items-center whitespace-nowrap shrink-0 bg-[#C8102E] text-white font-headline font-black text-[8pt] uppercase tracking-[0.12em] leading-none px-[2.2mm] py-[0.8mm] border border-white">
                  {EVENT_CONTENT.brand.name} {EVENT_CONTENT.brand.year}
                </span>
                <div className="w-[9mm] h-[4.4mm] border border-white overflow-hidden shrink-0">
                  <StGeorgeCrossSvg />
                </div>
              </div>
              <span
                className={`font-mono text-[8.2pt] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                  isWhite ? 'text-[#011A53]' : 'text-slate-200'
                }`}
              >
                {config.tickerDates}
              </span>
            </div>

            <h2
              className={`font-headline font-black uppercase tracking-tight leading-[1.08] ${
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
                  LIVE ARTISTS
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
                + MORE TO COME
              </span>
            </div>

            {config.showPortraits ? (
              <div className={`grid ${gridColsClass} ${cardGridGap}`}>
                {PUBLISHED_ARTISTS.map((artist, idx) => (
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
                      <div
                        className={`font-mono ${subtitleTextClass} font-bold uppercase leading-[1.15] mt-[0.7mm] ${
                          artist.alias
                            ? isWhite
                              ? 'text-[#C8102E]'
                              : 'text-[#ff2a4b]'
                            : isWhite
                            ? 'text-slate-700'
                            : 'text-slate-200'
                        }`}
                      >
                        {artist.alias ?? artist.roleTag}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={`grid ${gridColsClass} ${cardGridGap}`}>
                {config.artistNames.map((name, idx) => (
                  <div
                    key={`${name}-${idx}`}
                    className={`font-headline font-bold text-[9pt] uppercase border-b pb-[1.2mm] ${
                      isWhite
                        ? 'text-[#011A53] border-slate-300'
                        : 'text-white border-[#1a3b8b]'
                    }`}
                  >
                    {name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Speakers & Conversations Section — All Published Speakers */}
          <div className="flex-1 flex flex-col justify-center">
            <div className={`flex items-center justify-between gap-2 ${sectionHeaderMb}`}>
              <div className="flex items-center gap-[2mm] min-w-0">
                <span className="inline-flex items-center whitespace-nowrap shrink-0 bg-[#C8102E] text-white font-headline font-black text-[8pt] uppercase tracking-[0.1em] leading-none px-[2.2mm] py-[0.8mm] border border-white">
                  GUEST SPEAKERS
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
                + MORE TO COME
              </span>
            </div>

            {config.showPortraits ? (
              <div className={`grid ${gridColsClass} ${cardGridGap}`}>
                {PUBLISHED_SPEAKERS.map((speaker, idx) => (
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
                      {speaker.alias && (
                        <div
                          className={`font-mono ${subtitleTextClass} font-bold uppercase leading-[1.15] mt-[0.7mm] ${
                            isWhite ? 'text-[#C8102E]' : 'text-[#ff2a4b]'
                          }`}
                        >
                          {speaker.alias}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={`grid ${gridColsClass} ${cardGridGap}`}>
                {config.speakerNames.map((name, idx) => (
                  <div
                    key={`${name}-${idx}`}
                    className={`font-headline font-bold text-[9pt] uppercase border-b pb-[1.2mm] ${
                      isWhite
                        ? 'text-[#011A53] border-slate-300'
                        : 'text-white border-[#1a3b8b]'
                    }`}
                  >
                    {name}
                  </div>
                ))}
              </div>
            )}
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
      aria-label={`${EVENT_CONTENT.brand.name} ${EVENT_CONTENT.brand.year} A5 Flyer ${side === 'front' ? 'Front' : 'Back'}`}
    >
      {/* Authentic Website Background Layers */}
      {!isWhite && side === 'front' && (
        <>
          <div className="absolute inset-0 union-jack-hero-bg pointer-events-none" />
          <div className="absolute inset-0 grid-overlay opacity-35 pointer-events-none" />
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
