import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';

const cv = '/CV-Racha-Troudi.pdf';
export default defineConfig({
  site: 'https://racha-troudi.github.io',
  vite: { define: { 'import.meta.env.PUBLIC_CV_PATH': JSON.stringify(existsSync('public' + cv) ? cv : '') } }
});
