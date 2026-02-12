import { bitrixRequest } from '@/shared/api';
import {
  RoomResponseSchema,
  type Rooms,
} from './schema';

export async function getRooms(): Promise<Rooms> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.rooms.preview.additional',
  });

  // Парсим ответ API
  const parsed = RoomResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getBitrixRooms] Failed to parse response:', parsed.error);
    return { items: [], tabs: [] };
  }
  // Трансформируем сырые данные в нормализованный формат
  return parsed.data.result;
}
