// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react'; // <-- NUEVA IMPORTACIÓN
import emdash from 'emdash/astro';
import { d1, r2 } from '@emdash-cms/cloudflare';

export default defineConfig({
  output: 'server',
  integrations: [
    react(), // <-- NUEVA INTEGRACIÓN
    emdash({
      database: d1({ binding: 'DB' }),
      storage: r2({ binding: 'MEDIA' }),
    })
  ],
  adapter: cloudflare({
    session: false,
    routes: {
      extend: {
        include: [
          { pattern: '/modelos/*' }
        ]
      }
    }
  })
});