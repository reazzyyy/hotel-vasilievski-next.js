import { bitrixRequest } from '@/shared/api';
import {
  bitrixRoomApiResponseSchema,
  transformBitrixRooms,
  type BitrixRoomListResponse,
  type BitrixRoom,
} from './schema';

export async function getBitrixRooms(): Promise<BitrixRoomListResponse> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.rooms.preview/',
  });

  // Парсим ответ API
  const parsed = bitrixRoomApiResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getBitrixRooms] Failed to parse response:', parsed.error);
    return [];
  }

  // Трансформируем сырые данные в нормализованный формат
  return transformBitrixRooms(parsed.data.result);
}

// Получить один номер по ID
export async function getBitrixRoomById(id: string): Promise<BitrixRoom | null> {
  const rooms = await getBitrixRooms();
  return rooms.find((room) => room.id === id) ?? null;
}

// Получить один номер по CODE (slug)
export async function getBitrixRoomByCode(code: string): Promise<BitrixRoom | null> {
  const rooms = await getBitrixRooms();
  return rooms.find((room) => room.code === code) ?? null;
}
