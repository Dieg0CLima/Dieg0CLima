import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://diegoclima.com.br',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
