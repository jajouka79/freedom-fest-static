import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENT_CONTENT } from '../data/eventContent';
import { FESTIVAL_UPDATES } from '../data/updates';
import { PROTOCOL_DOCUMENTS } from '../data/protocols';
import { getFlyerRosterLayout, mergeFlyerConfig, updateFlyerOverride } from './configMerge';
import { FlyerConfig } from './types';

function makeSampleDefaults(): FlyerConfig {
  return {
    theme: 'website-royal',
    sideMode: 'double-sided',
    logoScale: 100,
    topBannerLeft: EVENT_CONTENT.brand.kicker,
    topBannerRight: EVENT_CONTENT.brand.editionLabel,
    heroLine1: EVENT_CONTENT.hero.line1,
    heroLine2: EVENT_CONTENT.hero.line2,
    heroLine3: EVENT_CONTENT.hero.line3,
    tickerDates: EVENT_CONTENT.dates.displayRange,
    tickerVenue: EVENT_CONTENT.venue.shortLine,
    tickerTagline: EVENT_CONTENT.dates.includedSummary.toUpperCase(),
    heroIntro: EVENT_CONTENT.manifesto.shortIntro,
    pillars: [{ title: 'TALKS', description: 'Live talks', accent: 'red' }],
    earlyBirdTitle: EVENT_CONTENT.tickets.earlyBird.shortTitle,
    earlyBirdPrice: EVENT_CONTENT.tickets.earlyBird.priceFormatted,
    earlyBirdDetails: EVENT_CONTENT.tickets.earlyBird.flyerSummary,
    dayTicketsTitle: EVENT_CONTENT.tickets.dayTickets.title,
    dayTicketsPrice: EVENT_CONTENT.tickets.dayTickets.priceLabel,
    dayTicketsDetails: EVENT_CONTENT.tickets.dayTickets.flyerSummary,
    glampingTitle: EVENT_CONTENT.tickets.glamping.title,
    glampingPrice: EVENT_CONTENT.tickets.glamping.priceLabel,
    glampingDetails: EVENT_CONTENT.tickets.glamping.flyerSummary,
    showGlampingPhoto: true,
    backHeadlinePrefix: EVENT_CONTENT.manifesto.prefix.toUpperCase(),
    backHeadlineHighlight: EVENT_CONTENT.manifesto.highlight.toUpperCase(),
    backHeadlineSuffix: EVENT_CONTENT.manifesto.suffix.toUpperCase(),
    backHeadlineOutline: EVENT_CONTENT.manifesto.outline.toUpperCase(),
    backIntro: EVENT_CONTENT.hero.paragraph1,
    showPortraits: true,
    artistsHeading: 'LIVE MUSIC & COMEDY',
    artistNames: ['Artist A'],
    speakersHeading: 'SPEAKERS & CONVERSATIONS',
    speakerNames: ['Speaker A'],
    websiteUrl: EVENT_CONTENT.brand.websiteUrl,
    ticketUrl: EVENT_CONTENT.tickets.checkoutUrl,
    qrCaption: 'SCAN FOR TICKETS',
    stallsNotice: EVENT_CONTENT.brand.stallsNotice,
    contactEmail: EVENT_CONTENT.brand.contactEmail,
    footerCopyright: EVENT_CONTENT.brand.copyright.replace(/\.$/, ''),
    includeBleed: false,
    showCropMarks: true,
    showSafeGuides: false,
  };
}

test('shared data stores derive dates and contact email from EVENT_CONTENT', () => {
  const stallUpdate = FESTIVAL_UPDATES.find((u) => u.id === 'stall-inquiries');
  assert.ok(stallUpdate);
  assert.equal(stallUpdate.href, `mailto:${EVENT_CONTENT.brand.contactEmail}`);
  assert.ok(
    PROTOCOL_DOCUMENTS.charter.sections[0].body.includes(EVENT_CONTENT.dates.displayRange)
  );
  assert.ok(
    PROTOCOL_DOCUMENTS.media.sections[2].body.includes(EVENT_CONTENT.brand.contactEmail)
  );
});

test('mergeFlyerConfig reflects updated defaults while preserving only overridden fields', () => {
  const v1Defaults = makeSampleDefaults();
  const overrides = updateFlyerOverride({}, v1Defaults, 'logoScale', 115);

  const v2Defaults: FlyerConfig = {
    ...v1Defaults,
    earlyBirdPrice: '£75',
    dayTicketsPrice: '£30',
  };

  const merged = mergeFlyerConfig(v2Defaults, overrides);
  assert.equal(merged.logoScale, 115);
  assert.equal(merged.earlyBirdPrice, '£75');
  assert.equal(merged.dayTicketsPrice, '£30');
});

test('updateFlyerOverride removes override key when value matches default', () => {
  const defaults = makeSampleDefaults();
  const withOverride = updateFlyerOverride({}, defaults, 'earlyBirdPrice', '£70');
  assert.deepEqual(withOverride, { earlyBirdPrice: '£70' });

  const cleared = updateFlyerOverride(withOverride, defaults, 'earlyBirdPrice', defaults.earlyBirdPrice);
  assert.deepEqual(cleared, {});
});

test('getFlyerRosterLayout adapts columns and density as artist/speaker counts grow', () => {
  assert.deepEqual(getFlyerRosterLayout(6, 7), { columns: 3, density: 'normal', totalRows: 5 });
  assert.deepEqual(getFlyerRosterLayout(7, 7), { columns: 3, density: 'balanced', totalRows: 6 });
  assert.deepEqual(getFlyerRosterLayout(10, 7), { columns: 3, density: 'compact', totalRows: 7 });
  assert.deepEqual(getFlyerRosterLayout(12, 10), { columns: 4, density: 'compact', totalRows: 6 });
});
