import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { news } from '../data/news';
import { SITE } from '../consts';
import { withBase } from '../i18n/utils';

export function GET(context: APIContext) {
  return rss({
    title: 'Group X — News & notes',
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: news.map((item) => ({
      title: item.title.en,
      pubDate: new Date(`${item.date}T12:00:00Z`),
      description: item.summary.en,
      link: withBase(`/news/${item.slug}/`),
    })),
    customData: '<language>en-us</language>',
  });
}
