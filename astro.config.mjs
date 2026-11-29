// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  adapter: vercel(),
  integrations: [sitemap(), mdx()],

  // Siempre usar trailing slash en las URLs
  trailingSlash: 'always',

  // Configuración de imágenes
  image: {
    layout: 'constrained',
    responsiveStyles: false,
  },
});