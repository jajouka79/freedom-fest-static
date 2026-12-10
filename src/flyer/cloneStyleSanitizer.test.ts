import test from 'node:test';
import assert from 'node:assert/strict';
import { ClonedElementLike, sanitizeClonedElement } from './cloneStyleSanitizer';

function createMockElement(
  tagName: string,
  className: string,
  initialStyles: Record<string, string>
): ClonedElementLike & { styles: Record<string, string> } {
  const styles: Record<string, string> = { ...initialStyles };
  return {
    tagName,
    className,
    styles,
    style: {
      getPropertyValue(prop: string) {
        return styles[prop] ?? '';
      },
      setProperty(prop: string, value: string) {
        styles[prop] = value;
      },
      removeProperty(prop: string) {
        const prev = styles[prop] ?? '';
        delete styles[prop];
        return prev;
      },
    },
  };
}

test('strips frozen pixel width/height/inline-size/block-size from auto-sized badges', () => {
  const badge = createMockElement(
    'SPAN',
    'bg-[#C8102E] text-white font-headline font-black text-[8pt] px-[2.2mm] py-[0.4mm] whitespace-nowrap shrink-0',
    {
      width: '96.12px',
      height: '17.5px',
      'inline-size': '96.12px',
      'block-size': '17.5px',
      'font-kerning': 'normal',
      'white-space': 'nowrap',
    }
  );

  sanitizeClonedElement(badge);

  assert.equal(badge.styles.width, undefined);
  assert.equal(badge.styles.height, undefined);
  assert.equal(badge.styles['inline-size'], undefined);
  assert.equal(badge.styles['block-size'], undefined);
  assert.equal(badge.styles['font-kerning'], undefined);
  assert.equal(badge.styles['white-space'], 'nowrap');
});

test('preserves explicit millimeter dimensions on thumbnails and QR boxes', () => {
  const thumb = createMockElement(
    'DIV',
    'w-[17.5mm] h-[17.5mm] shrink-0 bg-[#000B26] overflow-hidden border border-white/30',
    {
      width: '66.14px',
      height: '66.14px',
      'inline-size': '66.14px',
      'block-size': '66.14px',
    }
  );

  sanitizeClonedElement(thumb);

  assert.equal(thumb.styles.width, '66.14px');
  assert.equal(thumb.styles.height, '66.14px');
});

test('restores percentage sizing for w-full and h-full containers and fractional grid columns', () => {
  const grid = createMockElement('DIV', 'grid grid-cols-3 gap-[2.3mm] w-full', {
    width: '518.1px',
    height: '240.5px',
    'inline-size': '518.1px',
    'block-size': '240.5px',
    'grid-template-columns': '166.9px 166.9px 166.9px',
    'grid-template-rows': '76.2px 76.2px 76.2px',
  });

  sanitizeClonedElement(grid);

  assert.equal(grid.styles.width, '100%');
  assert.equal(grid.styles['inline-size'], undefined);
  assert.equal(grid.styles.height, undefined);
  assert.equal(grid.styles['block-size'], undefined);
  assert.equal(grid.styles['grid-template-columns'], 'repeat(3, minmax(0, 1fr))');
  assert.equal(grid.styles['grid-template-rows'], undefined);
});

test('preserves root a5-print-page sheet dimensions and restores w-auto on logo image', () => {
  const root = createMockElement('ARTICLE', 'a5-print-page relative overflow-hidden w-[148mm] h-[210mm]', {
    width: '559.37px',
    height: '793.7px',
  });
  sanitizeClonedElement(root);
  assert.equal(root.styles.width, '559.37px');
  assert.equal(root.styles.height, '793.7px');

  const logo = createMockElement('IMG', 'w-auto max-w-[132mm] object-contain mx-auto', {
    width: '280.12px',
    height: '143.62px',
    'inline-size': '280.12px',
  });
  sanitizeClonedElement(logo);
  assert.equal(logo.styles.width, 'auto');
  assert.equal(logo.styles['inline-size'], undefined);
  assert.equal(logo.styles.height, '143.62px');
});
