import { bitrixRequest } from '@/shared/api';
import { spaResponseSchema, SpaDetailPage, spaDetailPageResponseSchema, } from './schema';
import { ServiceCard } from '@/shared/ui/serviceCard/model';
import { mapImagePath } from '@shared/lib/mappers/imagePathMapper';

export async function getSpa(): Promise<ServiceCard[]> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.spa.list',
  });

  const parsed = spaResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getSpa] Failed to parse response:', parsed.error);
    return [];
  }

  return parsed.data.result;
}

export async function getSpaBySlug(slug: string): Promise<SpaDetailPage | null> {
  const data = await bitrixRequest<unknown>({
    path: `ozt1q2s403qu8s1w/mymenu.spa.detail?slug=${slug}`,
  });

  const parsed = spaDetailPageResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getSpaBySlug] Failed to parse response:', parsed.error);
    return null;
  }

  return { ...parsed.data.result, images: parsed.data.result.images?.map(image => ({ ...image, image: mapImagePath(image.image) })) || [] };
}
