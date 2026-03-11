import { z } from 'zod';

export const RoomSchema = z.object({
  id: z.number(),
  booking_id: z.number(),
  name: z.string(),
  description: z.string(),
  price: z.string(),
  characteristics: z
    .array(
      z.object({
        icon: z.string(),
        title: z.string(),
      }),
    )
    .optional(),
  alias: z.array(z.string()),
  alias_ru: z.array(z.string()),
  images: z.array(z.string()),
});

export const TabsSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const TabsList = z.array(TabsSchema);

export const RoomListSchema = z.array(RoomSchema);

export const RoomsShema = z.object({
  items: RoomListSchema,
  tabs: TabsList,
});

export const RoomResponseSchema = z.object({
  result: RoomsShema,
});

export type Room = z.infer<typeof RoomSchema>;
export type Rooms = z.infer<typeof RoomsShema>;
export type RoomList = z.infer<typeof RoomListSchema>;
export type RoomResponse = z.infer<typeof RoomResponseSchema>;
