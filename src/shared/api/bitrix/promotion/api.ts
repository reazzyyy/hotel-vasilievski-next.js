import { bitrixRequest } from '@/shared/api';
import {
  Promotion,
  PromotionResponseSchema,
  PromotionSchema,
  PromotionDetailPageSchema,
  PromotionResponsePerPageSchema,
  type PromotionList,
  type PromotionDetailPage,
  PromotionResponsePerPage,
  type PromotionPerPageSchema,
  type PromotionPerPage
} from './schema';

export async function getPromotions(): Promise<PromotionList> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.promotions.cards/',
    revalidate: 30,
  });

  const parsed = PromotionResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getPromotions] Failed to parse response:', parsed.error);
    return [];
  }

  return parsed.data.result.items;
}

export async function getPromotionsPerPage(page: number, limit: number): Promise<PromotionPerPage> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.promotions.cards/?page=${page}&limit=${limit}`,
    revalidate: 30,
  });
  const parsed = PromotionResponsePerPageSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getPromotionsPerPage] Failed to parse response:', parsed.error);
    return { items: [] as PromotionList, total: 0 } as unknown as PromotionPerPage;
  }
  return parsed.data?.result ?? { items: [], total: 0 };
}

export async function getPromotionById(id: string): Promise<PromotionDetailPage | null> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.promotions.cards/${id}`,
    revalidate: 30,
  });
  const parsed = PromotionDetailPageSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getPromotions] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data ?? null;
}
