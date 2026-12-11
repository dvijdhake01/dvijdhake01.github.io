import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Canonical origin for SEO metadata (sitemap / robots are static in public/).
 * The app itself is hash-routed, so one build serves Vercel (root) and
 * GitHub Pages (either root or repo subpath) without rewrites.
 */
const CANONICAL_ORIGIN = 'https://dvijdhake01.github.io';

/**
 * GitHub Pages serves a custom 404.html for unknown paths. Our SPA is
 * hash-routed (single page), so any unknown path should bounce back to the
 * app shell. This plugin copies dist/index.html -> dist/404.html so deep
 * links (e.g. /some/unknown/path) render the app instead of a raw 404.
 * Harmless on Vercel (never requested in normal flows).
 */
function spaFallbackPlugin(): Plugin {
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    closeBundle() {
      const outDir = join(process.cwd(), 'dist');
      const indexPath = join(outDir, 'index.html');
      const fallbackPath = join(outDir, '404.html');
      if (existsSync(indexPath)) {
        writeFileSync(fallbackPath, readFileSync(indexPath));
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // VERCEL_URL is injected by Vercel at build time; fall back to canonical.
  const siteUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : CANONICAL_ORIGIN;

  return {
    // Env-driven base path so the same build works at:
    //  - '/'           (Vercel root, local dev/preview)
    //  - '/<repo>/'    (GitHub Pages project site, e.g. /Developer-Portfolio/)
    base: process.env.VITE_BASE_PATH || './',
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    plugins: [react(), spaFallbackPlugin()],
    server: {
      port: 3000,
      open: true,
    },
    build: {
      outDir: 'dist',
      sourcemap: mode !== 'production',
    },
  };
});
