// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
  session: false,
    routes: {
      extend: {
        include: [
          { pattern: '/modelos/*' } // Forzamos que todo lo que empiece por /modelos/ vaya al Worker
        ]
      }
    }
  })
});