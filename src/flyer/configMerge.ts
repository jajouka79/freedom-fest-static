import { FlyerConfig } from './types';

export function mergeFlyerConfig(
  defaults: FlyerConfig,
  overrides: Partial<FlyerConfig>
): FlyerConfig {
  const legacyFeatureBoxes = (overrides as { pillars?: FlyerConfig['featureBoxes'] }).pillars;
  return {
    ...defaults,
    ...overrides,
    featureBoxes: overrides.featureBoxes ?? legacyFeatureBoxes ?? defaults.featureBoxes,
    artistCards: overrides.artistCards ?? defaults.artistCards,
    speakerCards: overrides.speakerCards ?? defaults.speakerCards,
    artistNames: overrides.artistNames ?? defaults.artistNames,
    speakerNames: overrides.speakerNames ?? defaults.speakerNames,
  };
}

export function updateFlyerOverride<K extends keyof FlyerConfig>(
  overrides: Partial<FlyerConfig>,
  defaults: FlyerConfig,
  key: K,
  value: FlyerConfig[K]
): Partial<FlyerConfig> {
  const next: Partial<FlyerConfig> = { ...overrides };
  const isDefault = JSON.stringify(value) === JSON.stringify(defaults[key]);
  if (isDefault) {
    delete next[key];
  } else {
    next[key] = value;
  }
  return next;
}

export interface FlyerRosterLayout {
  columns: 3 | 4;
  density: 'normal' | 'balanced' | 'compact';
  totalRows: number;
}

export function getFlyerRosterLayout(
  artistCount: number,
  speakerCount: number
): FlyerRosterLayout {
  const rowsAt3 = Math.ceil(artistCount / 3) + Math.ceil(speakerCount / 3);
  if (rowsAt3 <= 5) {
    return { columns: 3, density: 'normal', totalRows: rowsAt3 };
  }
  if (rowsAt3 === 6) {
    return { columns: 3, density: 'balanced', totalRows: rowsAt3 };
  }
  if (rowsAt3 === 7) {
    return { columns: 3, density: 'compact', totalRows: rowsAt3 };
  }
  const rowsAt4 = Math.ceil(artistCount / 4) + Math.ceil(speakerCount / 4);
  return { columns: 4, density: 'compact', totalRows: rowsAt4 };
}
