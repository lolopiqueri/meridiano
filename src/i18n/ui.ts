import type { Locale } from '../config/site';

export type CategoryKey = 'travel' | 'lifestyle' | 'digital-culture';

export interface CategoryMeta {
  key: CategoryKey;
  slug: Record<Locale, string>;
  label: Record<Locale, string>;
  description: Record<Locale, string>;
}

export const categories: Record<CategoryKey, CategoryMeta> = {
  travel: {
    key: 'travel',
    slug: { es: 'viajes', en: 'travel' },
    label: { es: 'Viajes', en: 'Travel' },
    description: {
      es: 'Crónicas de viaje pausado, rutas fuera de temporada y guías honestas para explorar mejor.',
      en: 'Slow travel dispatches, off-season routes, and honest guides for exploring thoughtfully.',
    },
  },
  lifestyle: {
    key: 'lifestyle',
    slug: { es: 'estilo-de-vida', en: 'lifestyle' },
    label: { es: 'Estilo de vida', en: 'Lifestyle' },
    description: {
      es: 'Rutinas conscientes, objetos duraderos y formas más serenas de habitar el día a día.',
      en: 'Mindful routines, enduring objects, and calmer ways to inhabit everyday life.',
    },
  },
  'digital-culture': {
    key: 'digital-culture',
    slug: { es: 'cultura-digital', en: 'digital-culture' },
    label: { es: 'Cultura digital', en: 'Digital Culture' },
    description: {
      es: 'Ensayos sobre trabajo remoto, la web independiente y cómo nos relacionamos con la tecnología.',
      en: 'Essays on remote work, the independent web, and how we live alongside technology.',
    },
  },
};

export const categoryList = Object.values(categories);

export function getCategoryBySlug(lang: Locale, slug: string): CategoryMeta | undefined {
  return categoryList.find((c) => c.slug[lang] === slug);
}

export const ui = {
  es: {
    tagline: 'Viajes, estilo de vida y cultura digital',
    metaDescription:
      'Meridiano es una revista digital independiente y bilingüe dedicada al viaje pausado, el diseño cotidiano y la cultura digital contemporánea.',
    skipToContent: 'Saltar al contenido principal',
    nav: {
      home: 'Portada',
      about: 'Nosotros',
      contact: 'Contacto',
      privacy: 'Privacidad',
      terms: 'Términos',
      cookies: 'Preferencias de cookies',
      menu: 'Menú',
      close: 'Cerrar',
      switchLang: 'Read in English',
      switchTheme: 'Cambiar tema claro/oscuro',
      rss: 'Feed RSS',
    },
    home: {
      issueLabel: 'Edición Digital · Invierno / Verano 2026',
      heroLead: 'Historias largas para leer sin prisa.',
      heroSub:
        'Crónicas de ciudades tranquilas, herramientas digitales con criterio y notas prácticas para vivir y viajar más ligero.',
      featuredLabel: 'Historia de portada',
      latestTitle: 'Últimos ensayos y guías',
      moreIn: 'Ver todo en',
      readArticle: 'Leer artículo',
      editorsPicks: 'Selección editorial',
      newsletterEyebrow: 'Carta semanal',
      newsletterTitle: 'Una edición breve cada domingo',
      newsletterBody:
        'Tres lecturas recomendadas, una guía de viaje nueva y enlaces que merecen atención. Sin ruido ni spam.',
      newsletterPlaceholder: 'tu@correo.com',
      newsletterButton: 'Suscribirme',
      newsletterSuccess:
        '¡Gracias! Hemos registrado tu correo en modo demostración. Conecta tu proveedor de newsletter (Buttondown, Brevo o Resend) para activar los envíos.',
      newsletterPrivacyNote: 'Puedes darte de baja en cualquier momento. Consulta nuestra',
    },
    article: {
      by: 'Por',
      published: 'Publicado',
      updated: 'Actualizado',
      minRead: 'min de lectura',
      tableOfContents: 'En este artículo',
      share: 'Compartir',
      copyLink: 'Copiar enlace',
      linkCopied: '¡Enlace copiado!',
      related: 'Sigue leyendo',
      backHome: 'Volver a la portada',
      editorialNote:
        'Artículo original elaborado y revisado por el equipo editorial de Meridiano.',
      authorRole: 'Editora de viajes y cultura',
    },
    ad: {
      label: 'Publicidad',
      previewNote: 'Espacio listo para Google AdSense',
      formats: {
        leaderboard: 'Banner adaptable · 728×90 / 320×100',
        inArticle: 'Anuncio en artículo · adaptable',
        inFeed: 'Anuncio en listado · adaptable',
        sidebar: 'Rectángulo lateral · 300×250',
      },
    },
    consent: {
      title: 'Privacidad y cookies',
      body: 'Usamos cookies técnicas necesarias y, con tu permiso, cookies publicitarias de Google AdSense para sostener esta revista independiente. Puedes aceptar, rechazar o elegir tus preferencias.',
      acceptAll: 'Aceptar todo',
      rejectAll: 'Solo necesarias',
      manage: 'Personalizar',
      save: 'Guardar preferencias',
      privacyLink: 'Política de privacidad',
      dialogTitle: 'Preferencias de privacidad',
      essentialLabel: 'Cookies esenciales',
      essentialDesc: 'Necesarias para guardar el idioma elegido, el tema visual y esta misma preferencia.',
      alwaysOn: 'Siempre activas',
      adsLabel: 'Publicidad y personalización (Google AdSense)',
      adsDesc: 'Permite mostrar anuncios relevantes y medir su rendimiento mediante Consent Mode v2.',
      analyticsLabel: 'Analítica agregada',
      analyticsDesc: 'Nos ayuda a entender qué artículos resultan más útiles de forma anónima.',
    },
    footer: {
      mission:
        'Una revista digital bilingüe sobre viajes conscientes, estilo de vida sereno y cultura digital independiente.',
      sections: 'Secciones',
      publication: 'Publicación',
      legal: 'Legal y transparencia',
      copyright: 'Todos los derechos reservados.',
      madeForReaders: 'Publicación independiente sostenida con publicidad respetuosa.',
    },
  },
  en: {
    tagline: 'Travel, lifestyle & digital culture',
    metaDescription:
      'Meridiano is an independent bilingual digital magazine covering slow travel, mindful everyday living, and contemporary digital culture.',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
      cookies: 'Cookie preferences',
      menu: 'Menu',
      close: 'Close',
      switchLang: 'Leer en Español',
      switchTheme: 'Toggle light/dark theme',
      rss: 'RSS Feed',
    },
    home: {
      issueLabel: 'Digital Edition · 2026',
      heroLead: 'Long reads meant to be read slowly.',
      heroSub:
        'Dispatches from quieter cities, thoughtful digital tools, and practical guides for living and traveling lighter.',
      featuredLabel: 'Cover Story',
      latestTitle: 'Latest essays & guides',
      moreIn: 'Explore all',
      readArticle: 'Read article',
      editorsPicks: 'Editorial picks',
      newsletterEyebrow: 'Sunday letter',
      newsletterTitle: 'A quiet dispatch every Sunday',
      newsletterBody:
        'Three recommended reads, one new travel guide, and links worth keeping. No noise, no spam.',
      newsletterPlaceholder: 'you@domain.com',
      newsletterButton: 'Subscribe',
      newsletterSuccess:
        'Thank you! Your email was captured in demo mode. Connect your newsletter provider (Buttondown, Brevo, or Resend) to enable live delivery.',
      newsletterPrivacyNote: 'Unsubscribe anytime. Review our',
    },
    article: {
      by: 'By',
      published: 'Published',
      updated: 'Updated',
      minRead: 'min read',
      tableOfContents: 'In this story',
      share: 'Share',
      copyLink: 'Copy link',
      linkCopied: 'Link copied!',
      related: 'Keep reading',
      backHome: 'Back to home',
      editorialNote:
        'Original feature written and reviewed by the Meridiano editorial desk.',
      authorRole: 'Travel & culture editor',
    },
    ad: {
      label: 'Advertisement',
      previewNote: 'Ready for Google AdSense',
      formats: {
        leaderboard: 'Responsive banner · 728×90 / 320×100',
        inArticle: 'In-article ad · fluid responsive',
        inFeed: 'In-feed ad · responsive',
        sidebar: 'Sidebar rectangle · 300×250',
      },
    },
    consent: {
      title: 'Privacy & cookies',
      body: 'We use essential cookies and, with your permission, Google AdSense advertising cookies to keep this independent magazine free. You can accept, decline, or customize your preferences.',
      acceptAll: 'Accept all',
      rejectAll: 'Essential only',
      manage: 'Customize',
      save: 'Save preferences',
      privacyLink: 'Privacy policy',
      dialogTitle: 'Privacy preferences',
      essentialLabel: 'Essential cookies',
      essentialDesc: 'Required to remember your language, theme choice, and privacy selection.',
      alwaysOn: 'Always on',
      adsLabel: 'Advertising & personalization (Google AdSense)',
      adsDesc: 'Allows displaying relevant ads and measuring performance via Consent Mode v2.',
      analyticsLabel: 'Aggregate analytics',
      analyticsDesc: 'Helps us understand which articles are most useful anonymously.',
    },
    footer: {
      mission:
        'A bilingual digital magazine exploring thoughtful travel, calmer daily living, and the independent web.',
      sections: 'Sections',
      publication: 'Publication',
      legal: 'Legal & transparency',
      copyright: 'All rights reserved.',
      madeForReaders: 'Independent publication supported by respectful advertising.',
    },
  },
} as const;

export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
