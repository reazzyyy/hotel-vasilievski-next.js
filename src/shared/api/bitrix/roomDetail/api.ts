import { bitrixRequest } from '@/shared/api';
import { RentDetailData, RentDetailDataResponseSchema } from './schema';

export async function getRoomDetail(id: string): Promise<RentDetailData> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.room.detail/${id}`,
  });
  const parsed = RentDetailDataResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getRoomDetail] Failed to parse response:', parsed.error);
    return {} as RentDetailData;
  }
  return parsed.data.result;
}
