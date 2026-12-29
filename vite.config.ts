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

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? PRODUCTION_BASE : '/',
  plugins: [react(), githubPagesFallback()],
  server: {
    port: 7001,
    strictPort: true,
  },
  build: {
    outDir: OUT_DIR,
    emptyOutDir: true,
  },
}));
