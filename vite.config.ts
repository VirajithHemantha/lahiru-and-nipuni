import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {WEDDING} from './src/wedding';

// Fills the link-preview tags in index.html from src/wedding.ts.
const linkPreview = (): Plugin => {
  const {couple, date, venue} = WEDDING;
  const names = `${couple.groom.en} & ${couple.bride.en}`;
  // Vercel sets this at build time; preview images need an absolute address.
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const values: Record<string, string> = {
    TITLE: `${names} | Wedding Invitation`,
    DESCRIPTION: date.numeric
      ? `${date.long.en} · ${venue.name.en}`
      : `You are warmly invited to the wedding of ${names}.`,
    COUPLE: names,
    SITE_URL: host ? `https://${host}` : '',
  };
  const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return {
    name: 'link-preview',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(/%(TITLE|DESCRIPTION|COUPLE|SITE_URL)%/g, (_, key) => escape(values[key])),
    },
  };
};

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), linkPreview()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify; file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
