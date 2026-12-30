import { copyFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const OUT_DIR = 'docs';

// GitHub Pages serves this site from the root of https://saras.kids/. The domain
// is set in public/CNAME, which each build copies into docs/. Without a custom
// domain, the site would live at /saras/ and this would need to match.
const PRODUCTION_BASE = '/';

// GitHub Pages has no rewrite rules, so opening a nested route directly looks
// for a file that isn't there. Pages then serves 404.html. Making that a copy
// of index.html lets react-router load and show the right page.
function githubPagesFallback(): Plugin {
  return {
    name: 'github-pages-fallback',
    apply: 'build',
    async writeBundle() {
      await copyFile(`${OUT_DIR}/index.html`, `${OUT_DIR}/404.html`);
    },
  };
}

// The key ends up in the public site, so it isn't a secret. It names the site in
// Plausible, which silently drops events for a name it doesn't know.
function checkAnalyticsKey(): Plugin {
  return {
    name: 'check-analytics-key',
    apply: 'build',
    configResolved({ env, logger }) {
      const key: string | undefined = env.PLAUSIBLE_ANALYTICS_KEY;
      if (!key) {
        logger.warn(
          'PLAUSIBLE_ANALYTICS_KEY is not set, so this build has no analytics.',
        );
      } else if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(key)) {
        throw new Error(
          `PLAUSIBLE_ANALYTICS_KEY must be the site's domain in Plausible, such as saras.kids, not "${key}".`,
        );
      }
    },
  };
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? PRODUCTION_BASE : '/',
  plugins: [react(), githubPagesFallback(), checkAnalyticsKey()],
  // Lets the app read PLAUSIBLE_ANALYTICS_KEY, from the shell or a .env file.
  envPrefix: ['VITE_', 'PLAUSIBLE_ANALYTICS_KEY'],
  server: {
    port: 7001,
    strictPort: true,
  },
  build: {
    outDir: OUT_DIR,
    emptyOutDir: true,
    rolldownOptions: {
      output: {
        // Serves Plausible's script from this site, under /analytics.
        chunkFileNames: ({ moduleIds }) =>
          moduleIds.some((id) => id.includes('@plausible-analytics/tracker'))
            ? 'analytics/plausible-[hash].js'
            : 'assets/[name]-[hash].js',
      },
    },
  },
}));
