import { NewsResponseSchema, NewsDetailPage, NewsDetailPageResponseSchema, NewsResponse, NewsCard, NewsDetailPageResponse, NewsPerPage, NewsResponsePerPageSchema } from './schema';
import { bitrixRequest } from '@/shared/api';

const NEWS_LIMIT = 16;

export async function getNews(): Promise<NewsCard> {

  const data = await bitrixRequest<NewsResponse>({
    path: 'ozt1q2s403qu8s1w/mymenu.news.cards',
  });

  const parsed = NewsResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getNews] Failed to parse response:', parsed.error);
    return [];
  }

  return parsed.data.result.slice(0, NEWS_LIMIT);
}


export async function getNewsPerPage(page: number, limit: number): Promise<NewsPerPage> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.news.list?page=' + page + '&limit=' + limit,
  });
  const parsed = NewsResponsePerPageSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getNewsPerPage] Failed to parse response:', parsed.error);
    return { items: [], totalPages: 0 } as unknown as NewsPerPage;
  }
  return parsed.data.result;
}

export async function getNewsItemBySlug(slug: string): Promise<NewsDetailPage | null> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.news.detail?slug=' + slug,

  });

  const parsed = NewsDetailPageResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getNewsItemById] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result;
}


export async function getNewsItemById(id: string): Promise<NewsDetailPage | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.promotions.detail?id=' + id,

  });

  const parsed = NewsDetailPageResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getNewsItemById] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result;
}
