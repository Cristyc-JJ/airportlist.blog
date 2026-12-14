import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_META } from '@/data/navigation';

export async function GET(context: { site?: URL }) {
  const articles = await getCollection('articles');
  return rss({
    title: SITE_META.name,
    description: SITE_META.description,
    site: context.site ?? SITE_META.domain,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/articles/${post.id}/`,
    })),
  });
}
