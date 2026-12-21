import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://foodtruck.jc-data-automation.com',
  integrations: [react()],
});
