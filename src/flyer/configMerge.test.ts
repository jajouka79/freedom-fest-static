import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENT_CONTENT } from '../data/eventContent';
import { FESTIVAL_UPDATES } from '../data/updates';
import { PROTOCOL_DOCUMENTS } from '../data/protocols';
import { getFlyerRosterLayout, mergeFlyerConfig, updateFlyerOverride } from './configMerge';
import { FLYER_CONTENT } from './flyerContent';
import { FlyerConfig } from './types';

function makeSampleDefaults(): FlyerConfig {
  return {
    theme: 'website-royal',
    sideMode: 'double-sided',
    logoScale: 100,
    topBannerLeft: FLYER_CONTENT.brand.kicker,
    topBannerRight: FLYER_CONTENT.brand.editionLabel,
    heroLine1: FLYER_CONTENT.front.heroLine1,
    heroLine2: FLYER_CONTENT.front.heroLine2,
    heroLine3: FLYER_CONTENT.front.heroLine3,
    tickerDates: FLYER_CONTENT.front.dates,
    tickerTagline: FLYER_CONTENT.front.tagline,
    featureBoxes: [{ title: 'TALKS', description: 'Live talks', accent: 'red' }],
    earlyBirdTitle: FLYER_CONTENT.front.tickets.earlyBirdTitle,
    earlyBirdPrice: FLYER_CONTENT.front.tickets.earlyBirdPrice,
    earlyBirdDetails: FLYER_CONTENT.front.tickets.earlyBirdDetails,
    dayTicketsTitle: FLYER_CONTENT.front.tickets.dayTicketsTitle,
    dayTicketsPrice: FLYER_CONTENT.front.tickets.dayTicketsPrice,
    dayTicketsDetails: FLYER_CONTENT.front.tickets.dayTicketsDetails,
    glampingTitle: FLYER_CONTENT.front.tickets.glampingTitle,
    glampingPrice: FLYER_CONTENT.front.tickets.glampingPrice,
    glampingDetails: FLYER_CONTENT.front.tickets.glampingDetails,
    showGlampingPhoto: true,
    backAnniversaryBadge: FLYER_CONTENT.back.anniversaryBadge,
    backHeadlinePrefix: FLYER_CONTENT.back.headlinePrefix,
    backHeadlineHighlight: FLYER_CONTENT.back.headlineHighlight,
    backHeadlineSuffix: FLYER_CONTENT.back.headlineSuffix,
    backHeadlineOutline: FLYER_CONTENT.back.headlineOutline,
    backIntro: FLYER_CONTENT.front.description,
    showPortraits: true,
    artistsHeading: FLYER_CONTENT.back.artistsHeading,
    artistCards: [{ id: 'artist-a', title: 'Artist A', subtitle: 'Live' }],
    artistNames: ['Artist A'],
    speakersHeading: FLYER_CONTENT.back.speakersHeading,
    speakerCards: [{ id: 'speaker-a', title: 'Speaker A', subtitle: '' }],
    speakerNames: ['Speaker A'],
    showSundayPrayers: true,
    sundayPrayersIcon: 'st-james',
    sundayPrayersTitle: FLYER_CONTENT.back.sundayPrayersTitle,
    sundayPrayersText: FLYER_CONTENT.back.sundayPrayersText,
    websiteUrl: FLYER_CONTENT.front.dock.websiteUrl,
    ticketUrl: FLYER_CONTENT.front.dock.ticketUrl,
    qrCaption: FLYER_CONTENT.front.dock.qrCaption,
    stallsNotice: FLYER_CONTENT.front.dock.stallsNotice,
    contactEmail: FLYER_CONTENT.front.dock.contactEmail,
    footerCopyright: FLYER_CONTENT.brand.copyright,
    includeBleed: false,
    showCropMarks: true,
    showSafeGuides: false,
  };
}

test('flyer content has its own dedicated source independent of website EVENT_CONTENT', () => {
  assert.ok(FLYER_CONTENT.front.description.includes('fifth year'));
  assert.ok(EVENT_CONTENT.hero.paragraph1.includes('5th year'));
  assert.notEqual(FLYER_CONTENT.front.description, EVENT_CONTENT.hero.paragraph1);
  assert.equal(FLYER_CONTENT.front.dock.badgeLabel, 'TICKETS AND MORE INFO');
  assert.equal(FLYER_CONTENT.front.dock.ticketUrl, 'https://www.freedomfestleicester.co.uk');
  assert.ok(FLYER_CONTENT.back.extraArtistBoxText.includes('Andrew Lawrence'));
  assert.equal(FLYER_CONTENT.front.featureBoxes.length, 4);
});

test('website data stores derive dates and contact email from EVENT_CONTENT', () => {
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
