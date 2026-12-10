export interface StyleMapLike {
  getPropertyValue(prop: string): string;
  setProperty(prop: string, value: string, priority?: string): void;
  removeProperty(prop: string): string;
}

export interface ClonedElementLike {
  tagName: string;
  className: string;
  style: StyleMapLike;
}

const EXPLICIT_WIDTH_RE = /(?:^|\s)(?:w-\[[^\]]+\]|w-(?:px|0|0\.5|\d+(?:\.\d+)?|1\/\d+|2\/\d+|3\/\d+|4\/\d+|5\/\d+|screen|min|max|fit))(?=\s|$)/;
const EXPLICIT_HEIGHT_RE = /(?:^|\s)(?:h-\[[^\]]+\]|h-(?:px|0|0\.5|\d+(?:\.\d+)?|1\/\d+|2\/\d+|3\/\d+|4\/\d+|5\/\d+|screen|min|max|fit))(?=\s|$)/;
const FULL_WIDTH_RE = /(?:^|\s)w-full(?=\s|$)/;
const FULL_HEIGHT_RE = /(?:^|\s)h-full(?=\s|$)/;
const AUTO_WIDTH_RE = /(?:^|\s)w-auto(?=\s|$)/;
const AUTO_HEIGHT_RE = /(?:^|\s)h-auto(?=\s|$)/;
const GRID_COLS_RE = /(?:^|\s)grid-cols-(\d+)(?=\s|$)/;
const ROOT_SHEET_RE = /(?:^|\s)a5-print-page(?=\s|$)/;

/**
 * Strips frozen computed pixel dimensions copied by `modern-screenshot` from auto-sized
 * elements so SVG `<foreignObject>` computes real CSS flex/grid/inline box layout with its
 * own font metrics (preventing subpixel font-metric differences on Windows/macOS DPI scaling
 * from forcing single-line badges and headings to wrap and overflow).
 */
export function sanitizeClonedElement(el: ClonedElementLike): void {
  const tag = el.tagName.toUpperCase();
  const className = typeof el.className === 'string' ? el.className : '';

  // Keep the root A5 sheet locked to its exact physical print dimensions
  if (ROOT_SHEET_RE.test(className)) {
    return;
  }

  // Never touch SVG or canvas elements
  if (tag === 'SVG' || tag === 'CANVAS') {
    return;
  }

  const style = el.style;

  // Avoid Chrome-injected font-kerning mismatch that shifts text widths slightly
  if (style.getPropertyValue('font-kerning') === 'normal') {
    style.removeProperty('font-kerning');
  }

  // Images: preserve explicit height/width, restore auto width for aspect-ratio logos
  if (tag === 'IMG') {
    if (AUTO_WIDTH_RE.test(className)) {
      style.setProperty('width', 'auto');
      style.removeProperty('inline-size');
    } else if (FULL_WIDTH_RE.test(className)) {
      style.setProperty('width', '100%');
      style.removeProperty('inline-size');
    }

    if (AUTO_HEIGHT_RE.test(className)) {
      style.setProperty('height', 'auto');
      style.removeProperty('block-size');
    } else if (FULL_HEIGHT_RE.test(className)) {
      style.setProperty('height', '100%');
      style.removeProperty('block-size');
    }
    return;
  }

  // Width / inline-size handling
  if (FULL_WIDTH_RE.test(className)) {
    style.setProperty('width', '100%');
    style.removeProperty('inline-size');
  } else if (!EXPLICIT_WIDTH_RE.test(className)) {
    style.removeProperty('width');
    style.removeProperty('inline-size');
  }

  // Height / block-size handling
  if (FULL_HEIGHT_RE.test(className)) {
    style.setProperty('height', '100%');
    style.removeProperty('block-size');
  } else if (!EXPLICIT_HEIGHT_RE.test(className)) {
    style.removeProperty('height');
    style.removeProperty('block-size');
  }

  // CSS Grid: replace frozen pixel track templates with true fractional columns and auto rows
  const gridColsMatch = className.match(GRID_COLS_RE);
  if (gridColsMatch) {
    const cols = Number(gridColsMatch[1]);
    if (cols > 0) {
      style.setProperty('grid-template-columns', `repeat(${cols}, minmax(0, 1fr))`);
    }
    style.removeProperty('grid-template-rows');
  }
}
