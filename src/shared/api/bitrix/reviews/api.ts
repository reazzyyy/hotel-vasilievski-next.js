import { bitrixRequest } from '@/shared/api';
import { ReviewCardResponseSchema, type ReviewCardProps, type ReviewCardResponse } from './schema';


export async function getReviews(): Promise<ReviewCardProps[]> {
  const data = await bitrixRequest<ReviewCardResponse>({
    path: 'ozt1q2s403qu8s1w/mymenu.reviews.list',
  });
  const parsed = ReviewCardResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getReviews] Failed to parse response:', parsed.error);
    return [];
  }
  return parsed.data?.result ?? [];
}
