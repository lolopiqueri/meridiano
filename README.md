# Meridiano — Revista Digital Bilingüe lista para Google AdSense

Proyecto editorial estático construido con **Astro** y **Vanilla CSS**, diseñado para velocidad máxima (Core Web Vitals / cero CLS), SEO bilingüe (`ES` / `EN` con `hreflang`), y monetización limpia con **Google AdSense**.

---

## Qué incluye este proyecto

- **Diseño editorial responsivo** con soporte automático de tema claro/oscuro (`color-scheme: light dark` + selector manual), tipografía serif (`Newsreader`) + sans (`DM Sans`) y fotografía optimizada a WebP con `astro:assets`.
- **12 artículos originales y completos** (6 en español + 6 traducciones equivalentes en inglés) en 3 categorías: *Viajes / Travel*, *Estilo de vida / Lifestyle* y *Cultura digital / Digital Culture*.
- **Integración centralizada de Google AdSense**:
  - `src/config/site.ts` y `.env.example` como única fuente de verdad para `PUBLIC_ADSENSE_CLIENT` y los IDs de bloques (`leaderboard`, `inArticle`, `inFeed`, `sidebar`).
  - Etiqueta `<meta name="google-adsense-account">` y carga asíncrona del script oficial de AdSense cuando configuras tu ID real.
  - Componente [`AdSlot.astro`](src/components/AdSlot.astro) con alturas mínimas reservadas (evita saltos de diseño / CLS) y etiqueta visible *Publicidad / Advertisement*.
  - Generación automática de `/ads.txt` desde [`src/pages/ads.txt.ts`](src/pages/ads.txt.ts).
- **Cumplimiento y confianza (E-E-A-T)**:
  - Banner de consentimiento no intrusivo + modal de preferencias con **Google Consent Mode v2** (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`).
  - Páginas legales y editoriales bilingües: *Nosotros / About*, *Contacto / Contact*, *Privacidad y cookies / Privacy* (mencionando AdSense y opt-out de Google Ads Settings) y *Términos / Terms*.
  - Biografías de autores, enlaces para compartir sin rastreadores de terceros y tabla de contenidos automática en cada artículo.
- **SEO y feeds listos**: `sitemap-index.xml` con `i18n`, `/robots.txt` dinámico permitiendo `Mediapartners-Google`, `/rss-es.xml`, `/rss-en.xml`, `canonical`, `hreflang`, Open Graph, Twitter Cards y JSON-LD (`WebSite`, `Article`, `BreadcrumbList`).
- **Listo para desplegar en Cloudflare Pages o Vercel** (`public/_headers` y `vercel.json`).

---

## Puesta en marcha local

```bash
npm install
cp .env.example .env
npm run dev
```

Mientras `PUBLIC_ADSENSE_CLIENT` conserve el valor de ejemplo (`ca-pub-0000000000000000`), el sitio **no dispara peticiones inválidas a AdSense** y muestra discretos marcos de vista previa para revisar dónde aparecerán los bloques.

---

## Cómo conectar tu cuenta real de Google AdSense

1. Crea o abre `.env` (y configura las mismas variables en Cloudflare Pages o Vercel):
   ```env
   PUBLIC_SITE_URL=https://tudominio.com
   PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   PUBLIC_ADSENSE_PREVIEW=false
   PUBLIC_ADSENSE_SLOT_LEADERBOARD=TU_SLOT_1
   PUBLIC_ADSENSE_SLOT_IN_ARTICLE=TU_SLOT_2
   PUBLIC_ADSENSE_SLOT_IN_FEED=TU_SLOT_3
   PUBLIC_ADSENSE_SLOT_SIDEBAR=TU_SLOT_4
   PUBLIC_CONTACT_EMAIL=hola@tudominio.com
   ```
2. Al ejecutar `npm run build`, se generan automáticamente:
   - `dist/ads.txt` con `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
   - `dist/robots.txt` apuntando a `https://tudominio.com/sitemap-index.xml`
   - `dist/sitemap-index.xml` con las URLs `es` y `en`
   - El `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=...">` en todas las páginas.

> **Nota sobre privacidad / EEE (Europa):** Google exige un CMP certificado por TCF v2.2 si recibes tráfico de la Unión Europea o Reino Unido. Puedes activar el mensaje gratuito de **Privacidad y mensajes** directamente dentro de tu panel de Google AdSense una vez aprobado tu dominio.

---

## Despliegue recomendado

### Opción A: Cloudflare Pages
1. Sube esta carpeta a un repositorio en GitHub.
2. En **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Configuración de compilación:
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Output directory: `dist`
4. Agrega las variables de entorno (`PUBLIC_SITE_URL`, `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_ADSENSE_PREVIEW=false`, etc.).
5. Conecta tu **dominio propio** (necesario para AdSense).

### Opción B: Vercel
1. Importa el repositorio en Vercel (detecta Astro automáticamente y aplica `vercel.json`).
2. Carga las mismas variables de entorno en **Settings → Environment Variables**.
3. Vincula tu dominio propio y verifica que `https://tudominio.com/ads.txt` responda correctamente.

---

## Cómo agregar nuevos artículos

Crea un archivo Markdown en `src/content/articles/es/` (y su par en `src/content/articles/en/`) compartiendo el mismo `translationKey` para que el selector de idioma y los metadatos `hreflang` los enlacen automáticamente:

```md
---
title: "Título del artículo"
description: "Resumen breve para SEO y tarjetas."
lang: "es"
slug: "slug-de-la-url"
translationKey: "clave-unica-compartida"
category: "travel" # travel | lifestyle | digital-culture
pubDate: 2026-12-27
author: "Tu nombre"
authorBio: "Breve biografía editorial."
readingTime: 7
cover: "../../../assets/images/tu-imagen.jpg"
coverAlt: "Descripción accesible de la foto"
tags: ["Etiqueta 1", "Etiqueta 2"]
---
```

Antes de conectar tu newsletter y formulario de contacto en producción, enlaza los handlers en `src/components/NewsletterBox.astro` y `src/pages/[lang]/contact.astro` a tu proveedor (por ejemplo, Buttondown, Brevo, Resend o Formspree).
