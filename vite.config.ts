import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base: the same build works at /frostys-website/ and at a custom domain root.
// SITE_URL is only used for absolute og/canonical links. The deploy workflow sets it.
const siteUrl = (process.env.SITE_URL || 'https://frostycat.net').replace(/^http:/, 'https:').replace(/\/$/, '');

export default defineConfig({
  base: './',
  plugins: [
    react(),
    { name: 'site-url', transformIndexHtml: (html: string) => html.replaceAll('%SITE_URL%', siteUrl) },
  ],
});
