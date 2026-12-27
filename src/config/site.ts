export type Locale = 'es' | 'en';

export const PLACEHOLDER_PUB_ID = 'ca-pub-0000000000000000';

const rawClient = import.meta.env.PUBLIC_ADSENSE_CLIENT || PLACEHOLDER_PUB_ID;
const isPlaceholderClient =
  !rawClient ||
  rawClient === PLACEHOLDER_PUB_ID ||
  !rawClient.startsWith('ca-pub-');

const previewFlag = import.meta.env.PUBLIC_ADSENSE_PREVIEW;

export const siteConfig = {
  brand: 'Meridiano',
  siteUrl: (import.meta.env.PUBLIC_SITE_URL || 'https://meridiano.example').replace(/\/$/, ''),
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'hola@meridiano.example',
  defaultLocale: 'es' as Locale,
  locales: ['es', 'en'] as Locale[],
  foundedYear: 2026,
  social: {
    x: 'https://x.com/',
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
  },
  adsense: {
    clientId: rawClient,
    /** Numeric publisher id used in ads.txt (e.g. pub-1234567890123456) */
    publisherId: rawClient.replace(/^ca-/, ''),
    /** True when using the placeholder ID so we avoid firing invalid AdSense requests */
    isPlaceholder: isPlaceholderClient,
    /** Show subtle editorial preview slots while integrating/reviewing locally */
    showPreview: previewFlag ? previewFlag === 'true' : isPlaceholderClient,
    slots: {
      leaderboard: import.meta.env.PUBLIC_ADSENSE_SLOT_LEADERBOARD || '1234567890',
      inArticle: import.meta.env.PUBLIC_ADSENSE_SLOT_IN_ARTICLE || '2345678901',
      inFeed: import.meta.env.PUBLIC_ADSENSE_SLOT_IN_FEED || '3456789012',
      sidebar: import.meta.env.PUBLIC_ADSENSE_SLOT_SIDEBAR || '4567890123',
    },
  },
  analytics: {
    gaMeasurementId: import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '',
  },
} as const;
