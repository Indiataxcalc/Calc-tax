import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ROOT_STATIC_FILES = [
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
  'google52f61139e9991b4d.html',
  'favicon.ico',
  'favicon.svg',
  'favicon-48x48.png',
  'favicon-96x96.png',
  'apple-touch-icon.png',
  'logo-192.png',
  'logo-512.png',
];

const ASSET_IMAGES = [
  'epf-withdrawal-feature.jpg',
  'epf-withdrawal-feature.webp',
  'form-15g-pf-withdrawal-feature.jpg',
  'form-15g-pf-withdrawal-feature.webp',
  'rent-tax-calculator-2027.webp',
  'tds-new-regime-2027.webp',
  'IMG_20241112_153310217_HDR_AE_86169a88.jpg',
];

export default defineConfig(() => {
  return {
    publicDir: false,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-root-static-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const distAssets = path.resolve(distDir, 'assets');
          if (!fs.existsSync(distDir)) return;
          fs.mkdirSync(distAssets, { recursive: true });

          for (const file of ROOT_STATIC_FILES) {
            const src = path.resolve(__dirname, file);
            if (fs.existsSync(src)) {
              fs.copyFileSync(src, path.resolve(distDir, file));
            }
          }
          for (const img of ASSET_IMAGES) {
            const src = path.resolve(__dirname, img);
            if (fs.existsSync(src)) {
              fs.copyFileSync(src, path.resolve(distAssets, img));
            }
          }
        },
      },
    ],
    build: {
      cssMinify: true,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
