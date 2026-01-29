import { z } from 'zod';

export const RoomSchema = z.object({
  id: z.number(),
  booking_id: z.number(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  characteristics: z.array(z.object({
    icon: z.string(),
    title: z.string(),
  })).optional(),
  alias: z.array(z.string()),
  alias_ru: z.array(z.string()),
  images: z.array(z.string()),
});

export const RoomListSchema = z.array(RoomSchema);

export const RoomResponseSchema = z.object({
  result: RoomListSchema,
});

export type Room = z.infer<typeof RoomSchema>;
export type RoomList = z.infer<typeof RoomListSchema>;
export type RoomResponse = z.infer<typeof RoomResponseSchema>;
