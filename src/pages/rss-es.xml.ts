import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';
import { ui } from '../i18n/ui';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles', (entry) => entry.data.lang === 'es')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  return rss({
    title: `${siteConfig.brand} (ES)`,
    description: ui.es.metaDescription,
    site: context.site ?? siteConfig.siteUrl,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      author: article.data.author,
      link: `/es/article/${article.data.slug}/`,
    })),
    customData: '<language>es-ES</language>',
  });
}
