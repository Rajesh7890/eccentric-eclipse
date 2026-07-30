// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import partytown from '@astrojs/partytown';

import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), partytown()],

  // Enables on-demand rendering capabilities
  // output: 'server',

  adapter: node({
    mode: 'standalone'
  })
});
