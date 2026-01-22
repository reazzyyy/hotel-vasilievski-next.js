import { bitrixRequest } from '@/shared/api';
import {
  Event,
  EventResponseSchema,
  EventSchema,
  EventDetailPageSchema,
  EventResponsePerPageSchema,
  type EventList,
  type EventDetailPage,
  type EventPerPage,
} from './schema';

export async function getEvents(): Promise<EventList> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.events.cards/',
    revalidate: 30,
  });

  const parsed = EventResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getEvents] Failed to parse response:', parsed.error);
    return [];
  }

  return parsed.data.result.items;
}

export async function getEventsPerPage(page: number, limit: number): Promise<EventPerPage> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.events.cards/?page=${page}&limit=${limit}`,
    revalidate: 30,
  });

  const parsed = EventResponsePerPageSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getEventsPerPage] Failed to parse response:', parsed.error);
    return { items: [] as EventList, total: 0 };
  }

  return parsed.data?.result ?? { items: [], total: 0 };
}

export async function getEventById(id: string): Promise<EventDetailPage | null> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.events.cards/${id}`,
    revalidate: 30,
  });

  const parsed = EventDetailPageSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getEventById] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data ?? null;
}
