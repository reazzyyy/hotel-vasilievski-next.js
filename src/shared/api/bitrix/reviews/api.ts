import { bitrixRequest } from '@/shared/api';
import { ReviewCardResponseSchema, type ReviewCardProps, type ReviewCardResponse } from './schema';


export async function getReviews(): Promise<ReviewCardProps[]> {
  const data = await bitrixRequest<ReviewCardResponse>({
    path: 't7cb2t5zkmm04yzc/mymenu.reviews.list',
  });
  const parsed = ReviewCardResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getReviews] Failed to parse response:', parsed.error);
    return [];
  }
  return parsed.data?.result ?? [];
}
