import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';
import { ui } from '../i18n/ui';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles', (entry) => entry.data.lang === 'en')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  return rss({
    title: `${siteConfig.brand} (EN)`,
    description: ui.en.metaDescription,
    site: context.site ?? siteConfig.siteUrl,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      author: article.data.author,
      link: `/en/article/${article.data.slug}/`,
    })),
    customData: '<language>en-US</language>',
  });
}
