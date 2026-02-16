import { bitrixRequest } from '@/shared/api';
import { PriceResponseSchema, type PriceList } from './schema';

export async function getPrice(): Promise<PriceList | null> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.price.list',
  });

  const parsed = PriceResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getPrice] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result.items;
}
