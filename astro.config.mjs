// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Für GitHub Pages: SITE = https://<user>.github.io, BASE = /<repo-name>
// Werden im GitHub-Actions-Workflow gesetzt; lokal läuft alles unter "/".
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
});
