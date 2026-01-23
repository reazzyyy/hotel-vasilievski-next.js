import { bitrixNewsResponseSchema, NewsCardSchemaResponseSchema } from './schema';
import { bitrixRequest } from '@/shared/api';

export async function getNews(): Promise<NewsCardSchemaResponseSchema> {

  const data = await bitrixRequest<bitrixNewsResponseSchema>({
    path: 'ozt1q2s403qu8s1w/mymenu.news.cards',
  });

  const parsed = bitrixNewsResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getNews] Failed to parse response:', parsed.error);
    return [];
  }

  return parsed.data.result;

}
