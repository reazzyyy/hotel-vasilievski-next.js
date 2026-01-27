import { bitrixRequest } from '@/shared/api';
import {
  RoomResponseSchema,
  RoomList,

  type Room,
} from './schema';

export async function getRooms(): Promise<RoomList> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.rooms.preview/',
  });

  // Парсим ответ API
  const parsed = RoomResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getBitrixRooms] Failed to parse response:', parsed.error);
    return [];
  }
  // Трансформируем сырые данные в нормализованный формат
  return parsed.data.result;
}

// Получить один номер по ID
export async function getRoomById(id: string): Promise<Room | null> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.rooms.preview/id=${id}`,

  });
  const parsed = RoomResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getBitrixRoomById] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result[0];
}

