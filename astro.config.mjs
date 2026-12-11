// @ts-check
import { defineConfig } from 'astro/config';

// Cuando el dominio esté listo, cambiar `site` (ej. 'https://www.shenlibarberstudio.com')
export default defineConfig({
  site: 'https://example.com',
  build: { inlineStylesheets: 'auto' },
});
