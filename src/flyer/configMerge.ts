import { FlyerConfig } from './types';

export function mergeFlyerConfig(
  defaults: FlyerConfig,
  overrides: Partial<FlyerConfig>
): FlyerConfig {
  return {
    ...defaults,
    ...overrides,
    pillars: overrides.pillars ?? defaults.pillars,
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
