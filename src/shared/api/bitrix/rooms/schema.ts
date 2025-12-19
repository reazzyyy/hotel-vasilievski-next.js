import { z } from 'zod';

export const bitrixRoomSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().default(''),
  price: z.number(),
  image: z.string().url().optional().default(''),
});

// если Bitrix отдаёт массив комнат:
export const bitrixRoomListSchema = z.array(bitrixRoomSchema);

// Типы получаем из схем:
export type BitrixRoomResponse = z.infer<typeof bitrixRoomSchema>;
export type BitrixRoomListResponse = z.infer<typeof bitrixRoomListSchema>;
