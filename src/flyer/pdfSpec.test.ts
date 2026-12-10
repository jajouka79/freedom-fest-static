import test from 'node:test';
import assert from 'node:assert/strict';
import { getFlyerPdfSpec } from './pdfSpec';

test('standard double-sided royal flyer uses exact A5 dimensions and 2 pages', () => {
  const spec = getFlyerPdfSpec({
    includeBleed: false,
    sideMode: 'double-sided',
    theme: 'website-royal',
  });

  assert.equal(spec.widthMm, 148);
  assert.equal(spec.heightMm, 210);
  assert.deepEqual(spec.sides, ['front', 'back']);
  assert.equal(spec.filename, 'freedom-fest-2027-a5-flyer.pdf');
  assert.equal(spec.backgroundColor, '#0b2875');
  assert.equal(spec.captureScale, 3);
});

test('3mm bleed adds 6mm to both A5 dimensions and appends bleed suffix', () => {
  const spec = getFlyerPdfSpec({
    includeBleed: true,
    sideMode: 'double-sided',
    theme: 'website-royal',
  });

  assert.equal(spec.widthMm, 154);
  assert.equal(spec.heightMm, 216);
  assert.equal(spec.filename, 'freedom-fest-2027-a5-flyer-3mm-bleed.pdf');
});

test('single-sided light ink flyer exports 1 page with white background and descriptive filename', () => {
  const spec = getFlyerPdfSpec({
    includeBleed: false,
    sideMode: 'front-only',
    theme: 'print-white',
  });

  assert.deepEqual(spec.sides, ['front']);
  assert.equal(spec.backgroundColor, '#ffffff');
  assert.equal(spec.filename, 'freedom-fest-2027-a5-flyer-front-only-light-ink.pdf');
});
