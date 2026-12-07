import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://diegoclima.com.br',
  // content lives one level up (data/profile.json, data/stats.json, assets-src/)
  vite: { server: { fs: { allow: ['..'] } } },
});
