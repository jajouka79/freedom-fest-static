import { CSSProperties, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Download, Printer, RotateCcw } from 'lucide-react';
import { EVENT_CONTENT } from '../data/eventContent';
import { FlyerSheet } from './FlyerSheet';
import {
  DEFAULT_FREEDOM_FEST_FLYER,
  mergeFlyerConfig,
  updateFlyerOverride,
} from './presets';
import { FlyerConfig, FlyerSideMode, FlyerThemeId } from './types';

const OVERRIDES_STORAGE_KEY = 'ff_a5_flyer_overrides_v1';

type EditorTab = 'front' | 'back' | 'print';
type ZoomLevel = '0.68' | '0.8' | '0.92' | '1';

interface FlyerStudioProps {
  onOpenFestivalSite: () => void;
}

function loadInitialOverrides(): Partial<FlyerConfig> {
  try {
    const raw = window.localStorage.getItem(OVERRIDES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Partial<FlyerConfig>;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function FlyerStudio({ onOpenFestivalSite }: FlyerStudioProps) {
  const [overrides, setOverrides] = useState<Partial<FlyerConfig>>(loadInitialOverrides);
  const [activeTab, setActiveTab] = useState<EditorTab>('front');
  const [zoom, setZoom] = useState<ZoomLevel>('0.8');
  const [previewSide, setPreviewSide] = useState<'both' | 'front' | 'back'>('both');

  const config = useMemo(
    () => mergeFlyerConfig(DEFAULT_FREEDOM_FEST_FLYER, overrides),
    [overrides]
  );

  useEffect(() => {
    try {
      if (Object.keys(overrides).length === 0) {
        window.localStorage.removeItem(OVERRIDES_STORAGE_KEY);
      } else {
        window.localStorage.setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [overrides]);

  const pageSizeCss = useMemo(() => {
    const w = config.includeBleed ? 154 : 148;
    const h = config.includeBleed ? 216 : 210;
    return { w, h, css: `@page { size: ${w}mm ${h}mm; margin: 0; }` };
  }, [config.includeBleed]);

  const updateField = <K extends keyof FlyerConfig>(key: K, value: FlyerConfig[K]) => {
    setOverrides((prev) => updateFlyerOverride(prev, DEFAULT_FREEDOM_FEST_FLYER, key, value));
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleReset = () => {
    setOverrides({});
  };

  const showFront = previewSide === 'both' || previewSide === 'front';
  const showBack =
    config.sideMode === 'double-sided' && (previewSide === 'both' || previewSide === 'back');

  const scaleStyle = useMemo<CSSProperties>(() => {
    return { zoom: parseFloat(zoom) };
  }, [zoom]);

  return (
    <div className="min-h-screen bg-[#000B26] text-white font-body flex flex-col">
      {/* Dynamic @page rule matching exact A5 trim or 3mm bleed dimensions */}
      <style>{pageSizeCss.css}</style>

      {/* Top Studio Bar */}
      <header className="no-print h-16 border-b-2 border-[#C8102E] bg-[#011A53] px-6 flex items-center justify-between gap-8 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onOpenFestivalSite}
            className="inline-flex items-center gap-1.5 text-xs font-headline font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Website</span>
          </button>
          <span className="text-slate-600" aria-hidden="true">
            |
          </span>
          <span className="font-headline text-sm font-black uppercase tracking-wider text-white whitespace-nowrap shrink-0">
            {EVENT_CONTENT.brand.name} {EVENT_CONTENT.brand.year} · A5 Print Flyer
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-headline font-bold uppercase tracking-wider text-slate-300">
          <button
            type="button"
            onClick={() => updateField('theme', 'website-royal')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              config.theme === 'website-royal'
                ? 'text-white border-[#C8102E]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Royal Edition
          </button>
          <button
            type="button"
            onClick={() => updateField('theme', 'print-white')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              config.theme === 'print-white'
                ? 'text-white border-[#C8102E]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Light Ink Edition
          </button>
          <button
            type="button"
            onClick={() =>
              updateField(
                'sideMode',
                config.sideMode === 'double-sided' ? 'front-only' : 'double-sided'
              )
            }
            className="py-1 border-b-2 border-transparent hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {config.sideMode === 'double-sided' ? 'Double-Sided (2pp)' : 'Single-Sided (1p)'}
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#ff2a4b] text-white font-headline text-xs font-black uppercase tracking-widest px-4 py-2.5 border-2 border-white shadow-[3px_3px_0px_#000B26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Export A5 PDF</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left Editor Sidebar */}
        <aside className="no-print w-full lg:w-[370px] border-b lg:border-b-0 lg:border-r border-[#1a3b8b] bg-[#011A53] flex flex-col shrink-0 lg:h-[calc(100vh-4rem)]">
          {/* Segmented Editor Tabs */}
          <div className="p-3 border-b border-[#1a3b8b]">
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#000B26] border border-[#1a3b8b]">
              {(
                [
                  ['front', 'Front Side'],
                  ['back', 'Back Side'],
                  ['print', 'Print Setup'],
                ] as const
              ).map(([tabId, label]) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setActiveTab(tabId)}
                  className={`py-2 px-2 text-xs font-headline font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === tabId
                      ? 'bg-[#C8102E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {activeTab === 'front' && (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                      Logo &amp; Hero
                    </h2>
                    <span className="font-mono text-xs text-slate-300 tabular-nums">
                      Logo {config.logoScale}%
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Center Logo Size
                    </label>
                    <input
                      type="range"
                      min={75}
                      max={125}
                      value={config.logoScale}
                      onChange={(e) => updateField('logoScale', Number(e.target.value))}
                      className="w-full accent-[#C8102E] cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Hero 1</label>
                      <input
                        type="text"
                        value={config.heroLine1}
                        onChange={(e) => updateField('heroLine1', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Hero 2</label>
                      <input
                        type="text"
                        value={config.heroLine2}
                        onChange={(e) => updateField('heroLine2', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Hero 3</label>
                      <input
                        type="text"
                        value={config.heroLine3}
                        onChange={(e) => updateField('heroLine3', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Dates Ribbon</label>
                    <input
                      type="text"
                      value={config.tickerDates}
                      onChange={(e) => updateField('tickerDates', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Venue Ribbon</label>
                    <input
                      type="text"
                      value={config.tickerVenue}
                      onChange={(e) => updateField('tickerVenue', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Intro Summary</label>
                    <textarea
                      rows={3}
                      value={config.heroIntro}
                      onChange={(e) => updateField('heroIntro', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none resize-none leading-relaxed"
                    />
                  </div>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Tickets &amp; Glamping
                  </h2>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-xs text-slate-300 mb-1">Weekend Pass</label>
                      <input
                        type="text"
                        value={config.earlyBirdTitle}
                        onChange={(e) => updateField('earlyBirdTitle', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Price</label>
                      <input
                        type="text"
                        value={config.earlyBirdPrice}
                        onChange={(e) => updateField('earlyBirdPrice', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-xs text-slate-300 mb-1">Glamping Title</label>
                      <input
                        type="text"
                        value={config.glampingTitle}
                        onChange={(e) => updateField('glampingTitle', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Status</label>
                      <input
                        type="text"
                        value={config.glampingPrice}
                        onChange={(e) => updateField('glampingPrice', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Glamping Copy</label>
                    <textarea
                      rows={2}
                      value={config.glampingDetails}
                      onChange={(e) => updateField('glampingDetails', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer">
                    <span>Show Bell Tents Photo</span>
                    <input
                      type="checkbox"
                      checked={config.showGlampingPhoto}
                      onChange={(e) => updateField('showGlampingPhoto', e.target.checked)}
                      className="h-4 w-4 accent-[#C8102E] cursor-pointer"
                    />
                  </label>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Website, QR Code &amp; Contact
                  </h2>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Prominent Website URL
                    </label>
                    <input
                      type="text"
                      value={config.websiteUrl}
                      onChange={(e) => updateField('websiteUrl', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Ticket Link (QR target)
                    </label>
                    <input
                      type="url"
                      value={config.ticketUrl}
                      onChange={(e) => updateField('ticketUrl', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Contact Email</label>
                    <input
                      type="text"
                      value={config.contactEmail}
                      onChange={(e) => updateField('contactEmail', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'back' && (
              <>
                <div className="space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Back Manifesto &amp; Roster
                  </h2>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Back Description</label>
                    <textarea
                      rows={4}
                      value={config.backIntro}
                      onChange={(e) => updateField('backIntro', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Artists Heading
                    </label>
                    <input
                      type="text"
                      value={config.artistsHeading}
                      onChange={(e) => updateField('artistsHeading', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Speakers Heading
                    </label>
                    <input
                      type="text"
                      value={config.speakersHeading}
                      onChange={(e) => updateField('speakersHeading', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <label className="flex items-center justify-between text-xs text-slate-200 bg-[#000B26] border border-[#1a3b8b] p-3 cursor-pointer">
                    <span>Show Artist &amp; Speaker Portraits</span>
                    <input
                      type="checkbox"
                      checked={config.showPortraits}
                      onChange={(e) => updateField('showPortraits', e.target.checked)}
                      className="h-4 w-4 accent-[#C8102E] cursor-pointer"
                    />
                  </label>

                  {!config.showPortraits && (
                    <>
                      <div>
                        <label className="block text-xs text-slate-300 mb-1">
                          Artists List (one per line)
                        </label>
                        <textarea
                          rows={5}
                          value={config.artistNames.join('\n')}
                          onChange={(e) =>
                            updateField(
                              'artistNames',
                              e.target.value.split('\n').filter((l) => l.trim().length > 0)
                            )
                          }
                          className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none leading-relaxed"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-300 mb-1">
                          Speakers List (one per line)
                        </label>
                        <textarea
                          rows={6}
                          value={config.speakerNames.join('\n')}
                          onChange={(e) =>
                            updateField(
                              'speakerNames',
                              e.target.value.split('\n').filter((l) => l.trim().length > 0)
                            )
                          }
                          className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none leading-relaxed"
                        />
                      </div>
                    </>
                  )}
                </div>
              </>
            )}

            {activeTab === 'print' && (
              <>
                <div className="space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Paper &amp; Style
                  </h2>

                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['website-royal', 'Royal Website Style'],
                        ['print-white', 'White Paper Saver'],
                      ] as [FlyerThemeId, string][]
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => updateField('theme', value)}
                        className={`py-2 px-2.5 text-xs font-headline font-bold uppercase border transition-colors cursor-pointer ${
                          config.theme === value
                            ? 'bg-[#C8102E] border-white text-white'
                            : 'bg-[#000B26] border-[#1a3b8b] text-slate-300 hover:border-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['double-sided', 'Double-Sided (2pp)'],
                        ['front-only', 'Single-Sided (1p)'],
                      ] as [FlyerSideMode, string][]
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => updateField('sideMode', value)}
                        className={`py-2 px-2.5 text-xs font-headline font-bold uppercase border transition-colors cursor-pointer ${
                          config.sideMode === value
                            ? 'bg-[#C8102E] border-white text-white'
                            : 'bg-[#000B26] border-[#1a3b8b] text-slate-300 hover:border-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#000B26] border border-[#1a3b8b] p-3.5 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Trim Size</span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        148 × 210 mm (A5)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">PDF Page Size</span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        {pageSizeCss.w} × {pageSizeCss.h} mm
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Commercial Bleed &amp; Marks
                  </h2>

                  <label className="flex items-start justify-between gap-3 bg-[#000B26] border border-[#1a3b8b] p-3 cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-white">Add 3mm Print Bleed</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Exports 154 × 216 mm for UK print shops (Solopress, Instantprint, Vistaprint).
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={config.includeBleed}
                      onChange={(e) => updateField('includeBleed', e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#C8102E] cursor-pointer shrink-0"
                    />
                  </label>

                  {config.includeBleed && (
                    <label className="flex items-start justify-between gap-3 bg-[#000B26] border border-[#1a3b8b] p-3 cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white">Corner Crop Marks</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          Hairline trim marks at 148 × 210 mm corners.
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={config.showCropMarks}
                        onChange={(e) => updateField('showCropMarks', e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#C8102E] cursor-pointer shrink-0"
                      />
                    </label>
                  )}

                  <label className="flex items-start justify-between gap-3 bg-[#000B26] border border-[#1a3b8b] p-3 cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-white">Screen Safe-Margin Guides</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        5mm safe zone preview (hidden when printing).
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={config.showSafeGuides}
                      onChange={(e) => updateField('showSafeGuides', e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#C8102E] cursor-pointer shrink-0"
                    />
                  </label>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-2">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Print-to-PDF Checklist
                  </h2>
                  <ol className="text-xs text-slate-200 space-y-1 list-decimal list-inside leading-relaxed">
                    <li>Click <strong>Export A5 PDF</strong> and choose <strong>Save as PDF</strong>.</li>
                    <li>Set Margins to <strong>None</strong> and Scale to <strong>100%</strong>.</li>
                    <li>Enable <strong>Background graphics</strong>.</li>
                  </ol>
                </div>

                <div className="border-t border-[#1a3b8b] pt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C8102E] hover:bg-[#ff2a4b] text-white font-headline text-xs font-black uppercase tracking-wider px-4 py-2.5 border-2 border-white cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Save A5 PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 bg-[#000B26] hover:bg-[#082d8c] border border-[#1a3b8b] text-slate-200 text-xs font-semibold px-3 py-2.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>

        {/* Right Live Print Desk */}
        <main className="flex-1 flex flex-col min-w-0 bg-[#05102E]">
          <div className="no-print h-12 border-b border-[#1a3b8b] bg-[#000B26]/80 px-6 flex items-center justify-between gap-4 shrink-0">
            <div className="text-xs font-mono text-slate-300 tabular-nums">
              A5 Portrait · {pageSizeCss.w} × {pageSizeCss.h} mm
              {config.includeBleed ? ' · 3mm Bleed' : ''}
            </div>

            <div className="flex items-center gap-4">
              {config.sideMode === 'double-sided' && (
                <div className="flex items-center gap-1 bg-[#011A53] p-0.5 border border-[#1a3b8b]">
                  {(
                    [
                      ['both', 'Both Sides'],
                      ['front', 'Front'],
                      ['back', 'Back'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPreviewSide(val)}
                      className={`px-2.5 py-1 text-xs font-headline font-bold uppercase transition-colors cursor-pointer ${
                        previewSide === val
                          ? 'bg-[#C8102E] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}

              <div className="hidden sm:flex items-center gap-1 bg-[#011A53] p-0.5 border border-[#1a3b8b] font-mono tabular-nums">
                {(
                  [
                    ['0.68', '68%'],
                    ['0.8', '80%'],
                    ['0.92', '92%'],
                    ['1', '100%'],
                  ] as [ZoomLevel, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setZoom(val)}
                    className={`px-2 py-1 text-xs transition-colors cursor-pointer ${
                      zoom === val ? 'bg-[#C8102E] text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-6 lg:p-8 flex items-start justify-center">
            <div
              className="print-only-root flex flex-wrap items-start justify-center gap-8"
              style={scaleStyle}
            >
              {showFront && (
                <div className="flyer-page-slot flex flex-col items-center gap-2">
                  <span className="no-print text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    Side A · Front (148 × 210 mm)
                  </span>
                  <FlyerSheet config={config} side="front" />
                </div>
              )}

              {showBack && (
                <div className="flyer-page-slot flex flex-col items-center gap-2">
                  <span className="no-print text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    Side B · Back (148 × 210 mm)
                  </span>
                  <FlyerSheet config={config} side="back" />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
