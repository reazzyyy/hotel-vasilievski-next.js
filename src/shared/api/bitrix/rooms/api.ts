import { bitrixRequest } from '@/shared/api'; // твой общий клиент
import { bitrixRoomListSchema, type BitrixRoomListResponse } from './schema';

export async function getBitrixRooms(): Promise<BitrixRoomListResponse> {
  const data = await bitrixRequest<unknown>({
    path: '/rooms', // или конкретный REST-метод Bitrix
  });

  // если битриксRequest может вернуть null — подстрахуемся
  const parsed = bitrixRoomListSchema.safeParse(data ?? []);

  if (!parsed.success) {
    // тут можно залогировать, кинуть ошибку, вернуть пустой массив — на твой вкус
    return [];
  }

  return parsed.data;
}
