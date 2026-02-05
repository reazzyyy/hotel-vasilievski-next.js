import { bitrixRequest } from '@/shared/api';
import { Gallery, GalleryResponseSchema } from './schema';

export async function getGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.gallery.get',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result;
}
