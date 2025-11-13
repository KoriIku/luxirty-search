import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import vitePluginGenerateOpensearch from './scripts/vite-plugin-generate-opensearch.js';

// https://astro.build/config
export default defineConfig({
  integrations: [vue()],
  output: 'static',
  vite: {
    envPrefix: 'VITE_',
    plugins: [vitePluginGenerateOpensearch()],
  },
});

