import { NewsResponseSchema, NewsDetailPage, NewsDetailPageResponseSchema, NewsResponse, NewsCard, NewsDetailPageResponse } from './schema';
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


export async function getNewsItemById(id: string): Promise<NewsDetailPage | null> {
  const data = await bitrixRequest<NewsDetailPageResponse>({
    path: 'ozt1q2s403qu8s1w/mymenu.news.detail?id=' + id,

  });

  const parsed = NewsDetailPageResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getNewsItemById] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result;
}
