import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({ command }) => {
  return {
    base: './',
    define: {
      __HAS_FLYER_FILE_SYNC__: JSON.stringify(command === 'serve'),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const rootHtmlPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(rootHtmlPath)) {
            const flyerDir = path.resolve(distDir, 'flyer');
            const promoDir = path.resolve(distDir, 'promo');
            fs.mkdirSync(flyerDir, {recursive: true});
            fs.mkdirSync(promoDir, {recursive: true});
            const rootHtml = fs.readFileSync(rootHtmlPath, 'utf8');
            const rootAnchoredHtml = rootHtml
              .replace('<head>', '<head>\n    <base href="/" />')
              .replace(/(src|href)="\.\/([^"]+)"/g, '$1="/$2"');
            fs.writeFileSync(path.resolve(flyerDir, 'index.html'), rootAnchoredHtml, 'utf8');
            fs.writeFileSync(path.resolve(promoDir, 'index.html'), rootAnchoredHtml, 'utf8');
            fs.writeFileSync(path.resolve(distDir, '404.html'), rootAnchoredHtml, 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
