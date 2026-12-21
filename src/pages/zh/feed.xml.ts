import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { news } from '../../data/news';
import { SITE } from '../../consts';
import { withBase } from '../../i18n/utils';

export function GET(context: APIContext) {
  return rss({
    title: 'Group X — 动态与随笔',
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: news.map((item) => ({
      title: item.title.zh,
      pubDate: new Date(`${item.date}T12:00:00Z`),
      description: item.summary.zh,
      link: withBase(`/zh/news/${item.slug}/`),
    })),
    customData: '<language>zh-cn</language>',
  });
}
