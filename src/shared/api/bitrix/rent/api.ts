import { bitrixRequest } from '@/shared/api';
import { RentPage, RentPageResponseSchema } from './schema';


export async function getRentPage(): Promise<RentPage> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.rent',
  });
  const parsed = RentPageResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getRent] Failed to parse response:', parsed.error);
    return {} as RentPage;
  }
  return parsed.data.result;
}
