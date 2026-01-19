import { bitrixRequest } from '@/shared/api';
import {
  BitrixPromotion,
  bitrixPromotionResponseSchema,
  bitrixPromotionSchema,
  bitrixPromotionDetailSchema,
  type BitrixPromotionList,
  type BitrixPromotionDetail,
} from './schema';

export async function getBitrixPromotions(): Promise<BitrixPromotionList> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.promotions.cards/',
    revalidate: 30,
  });

  const parsed = bitrixPromotionResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getBitrixPromotions] Failed to parse response:', parsed.error);
    return [];
  }

  return parsed.data.result.items;
}

export async function getBitrixPromotionById(id: string): Promise<BitrixPromotionDetail | null> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.promotions.cards/${id}`,
    revalidate: 30,
  });
  const parsed = bitrixPromotionDetailSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getBitrixPromotions] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data ?? null;
}
