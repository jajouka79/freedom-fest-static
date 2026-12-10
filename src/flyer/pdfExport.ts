import { jsPDF } from 'jspdf';
import { domToPng } from 'modern-screenshot';
import { LOGO_IMAGE_URL } from '../data/branding';
import { sanitizeClonedElement } from './cloneStyleSanitizer';
import { getFlyerPdfSpec } from './pdfSpec';
import { FlyerConfig } from './types';

export interface ExportFlyerPdfResult {
  filename: string;
  pageCount: number;
  sizeBytes: number;
  widthMm: number;
  heightMm: number;
  blob: Blob;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to encode asset blob as data URL'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

let cachedLogoDataUrlPromise: Promise<string | false> | null = null;

function getSameOriginLogoDataUrl(): Promise<string | false> {
  if (!cachedLogoDataUrlPromise) {
    cachedLogoDataUrlPromise = fetch('/api/assets/logo', { cache: 'force-cache' })
      .then(async (res) => {
        if (!res.ok) return false;
        const blob = await res.blob();
        return blobToDataUrl(blob);
      })
      .catch(() => false);
  }
  return cachedLogoDataUrlPromise;
}

async function waitForNodeAssets(container: HTMLElement): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  // Wait for any asynchronous QR code SVG to finish generating
  const qrDeadline = Date.now() + 2000;
  while (
    container.querySelector('[data-qr-code="true"][data-qr-ready="false"]') &&
    Date.now() < qrDeadline
  ) {
    await new Promise((resolve) => window.setTimeout(resolve, 25));
  }

  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const done = () => {
            img.removeEventListener('load', done);
            img.removeEventListener('error', done);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode errors on already-failed or SVG images
        }
      }
    })
  );
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60_000);
}

export async function exportFlyerPagesToPdf(
  pageElements: HTMLElement[],
  config: FlyerConfig,
  options?: { download?: boolean }
): Promise<ExportFlyerPdfResult> {
  if (pageElements.length === 0) {
    throw new Error('No flyer pages were found to export.');
  }

  const spec = getFlyerPdfSpec(config);
  // Exact CSS pixel dimensions at standard 96 CSS DPI (1 in = 25.4 mm)
  const exactWidthPx = (spec.widthMm * 96) / 25.4;
  const exactHeightPx = (spec.heightMm * 96) / 25.4;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [spec.widthMm, spec.heightMm],
    compress: true,
  });

  const fetchFn = async (url: string): Promise<string | false> => {
    if (url === LOGO_IMAGE_URL || url.startsWith('https://lh3.googleusercontent.com/')) {
      return getSameOriginLogoDataUrl();
    }
    return false;
  };

  for (let idx = 0; idx < pageElements.length; idx += 1) {
    const pageEl = pageElements[idx];
    await waitForNodeAssets(pageEl);

    const pngDataUrl = await domToPng(pageEl, {
      scale: spec.captureScale,
      width: exactWidthPx,
      height: exactHeightPx,
      backgroundColor: spec.backgroundColor,
      fetchFn,
      style: {
        boxShadow: 'none',
        margin: '0',
      },
      onCloneEachNode: (cloned) => {
        if (cloned instanceof HTMLElement) {
          sanitizeClonedElement(cloned);
        }
      },
      filter: (node) => {
        if (node instanceof HTMLElement && node.classList.contains('no-print')) {
          return false;
        }
        return true;
      },
    });

    if (idx > 0) {
      pdf.addPage([spec.widthMm, spec.heightMm], 'portrait');
    }

    pdf.addImage(pngDataUrl, 'PNG', 0, 0, spec.widthMm, spec.heightMm, undefined, 'FAST');
  }

  const pdfBlob = pdf.output('blob');
  if (options?.download !== false) {
    triggerBlobDownload(pdfBlob, spec.filename);
  }

  return {
    filename: spec.filename,
    pageCount: pageElements.length,
    sizeBytes: pdfBlob.size,
    widthMm: spec.widthMm,
    heightMm: spec.heightMm,
    blob: pdfBlob,
  };
}
