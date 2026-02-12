import { bitrixRequest } from '@/shared/api';
import {
  EventResponseSchema,
  EventDetailPageSchema,
  EventResponsePerPageSchema,
  type EventList,
  type EventDetailPage,
  type EventPerPage,
  EventDetailPageResponseSchema,
} from './schema';
import { mapEventsImagePath, mapImagesInArray } from '@shared/lib/mappers';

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

  return mapEventsImagePath(parsed.data.result);
}

export async function getEventsPerPage(page: number, limit: number): Promise<EventPerPage> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.events.list?page=${page}&limit=${limit}`,
    revalidate: 30,
  });

  const parsed = EventResponsePerPageSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getEventsPerPage] Failed to parse response:', parsed.error);
    return { items: [], totalPages: 0 } as unknown as EventPerPage;
  }

  return parsed.data?.result;
}

export async function getEventById(id: string): Promise<EventDetailPage | null> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.events.cards/${id}`,
    revalidate: 30,
  });

  const parsed = EventDetailPageResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getEventById] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result;
}

export async function getEventBySlug(slug: string): Promise<EventDetailPage | null> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.events.detail?slug=${slug}`,
    revalidate: 30,
  });

  const parsed = EventDetailPageResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getEventBySlug] Failed to parse response:', parsed.error);
    return null;
  }

  return { ...parsed.data.result, images: mapImagesInArray(parsed.data.result.images) };
}
