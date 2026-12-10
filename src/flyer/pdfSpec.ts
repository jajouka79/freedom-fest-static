import { FlyerConfig } from './types';

export interface FlyerPdfSpec {
  widthMm: number;
  heightMm: number;
  sides: ('front' | 'back')[];
  filename: string;
  backgroundColor: string;
  captureScale: number;
}

export function getFlyerPdfSpec(
  config: Pick<FlyerConfig, 'includeBleed' | 'sideMode' | 'theme'>
): FlyerPdfSpec {
  const widthMm = config.includeBleed ? 154 : 148;
  const heightMm = config.includeBleed ? 216 : 210;
  const sides: ('front' | 'back')[] =
    config.sideMode === 'double-sided' ? ['front', 'back'] : ['front'];

  const parts = ['freedom-fest-2027-a5-flyer'];
  if (config.sideMode === 'front-only') {
    parts.push('front-only');
  }
  if (config.theme === 'print-white') {
    parts.push('light-ink');
  }
  if (config.includeBleed) {
    parts.push('3mm-bleed');
  }

  return {
    widthMm,
    heightMm,
    sides,
    filename: `${parts.join('-')}.pdf`,
    backgroundColor: config.theme === 'print-white' ? '#ffffff' : '#0b2875',
    captureScale: 3,
  };
}
