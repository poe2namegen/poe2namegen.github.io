import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://poe2namegen.github.io',
  trailingSlash: 'always',
  integrations: [preact()],
  vite: {
    plugins: [tailwindcss()],
  },
});
