import netlify from '@astrojs/netlify';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.tylerbainbridge.com',
  // Pages are static, except the home page. It renders on the server to load recs.
  adapter: netlify({
    // This site has no edge functions, so do not emulate them locally.
    devFeatures: { images: true, environmentVariables: false, edgeFunctions: false },
  }),
});
