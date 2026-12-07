import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://diegoclima.com.br',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  // keep the copy byte-for-byte as written (no curly quotes or dashes substitution)
  markdown: { smartypants: false },
  devToolbar: { enabled: false },
});
