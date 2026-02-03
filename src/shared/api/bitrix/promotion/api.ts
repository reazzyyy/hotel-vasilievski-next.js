import { bitrixRequest } from '@/shared/api';
import {
  PromotionResponseSchema,
  PromotionDetailPageSchema,
  PromotionResponsePerPageSchema,
  type PromotionList,
  type PromotionDetailPage,
  type PromotionPerPage,
  type PromotionDetailPageResponse,
  PromotionDetailPageResponseSchema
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
    path: `t7cb2t5zkmm04yzc/mymenu.promotions.cards?page=${page}&limit=${limit}`,
    revalidate: 30,
  });
  const parsed = PromotionResponsePerPageSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getPromotionsPerPage] Failed to parse response:', parsed.error);
    return { items: [] as PromotionList, totalPages: 0 } as unknown as PromotionPerPage;
  }
  return parsed.data?.result ?? { items: [], totalPages: 0 };
}

export async function getPromotionById(id: string): Promise<PromotionDetailPage | null> {
  const data = await bitrixRequest<PromotionDetailPageResponse>({
    path: `t7cb2t5zkmm04yzc/mymenu.promotions.detail?id=${id}`,
    revalidate: 30,
  });
  const parsed = PromotionDetailPageResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getPromotions] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result ?? null;
}

export async function getPromotionBySlug(slug: string): Promise<PromotionDetailPage | null> {
  const data = await bitrixRequest<PromotionDetailPageResponse>({
    path: `ozt1q2s403qu8s1w/mymenu.promotions.detail?slug=${slug}`,
    revalidate: 30,
  });
  const parsed = PromotionDetailPageResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getPromotionBySlug] Failed to parse response:', parsed.error);
    return null;
  }
  return parsed.data.result ?? null;
}
