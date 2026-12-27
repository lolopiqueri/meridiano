import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

export const GET: APIRoute = () => {
  const pubId = siteConfig.adsense.publisherId;
  const header = siteConfig.adsense.isPlaceholder
    ? '# REEMPLAZA PUBLIC_ADSENSE_CLIENT en .env (o src/config/site.ts) con tu ID real ca-pub-XXXXXXXXXXXXXXXX\n'
    : '';
  const body = `${header}google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
