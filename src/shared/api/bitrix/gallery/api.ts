import { bitrixRequest } from '@/shared/api';
import { Gallery, GalleryResponseSchema, type GalleryItemsList } from './schema';
import { mapGalleryImagePath } from '@shared/lib/mappers';



export async function getGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=23&prop=PHOTOS',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }


  return parsed.data.result;
  // return {
  //   ...parsed.data.result,
  //   items: mapGalleryImagePath(parsed.data.result.items),
  // };
}
export async function getAboutPageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=22&prop=MORE_PHOTOS',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }


  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}
export async function getRestaurantPageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=24&prop=PHOTOS&element_id=71',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }
  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}

export async function getCorporatePageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=26&prop=PHOTOS&element_id=134',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }
  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}

export async function getBanquetPageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=24&prop=PHOTOS&element_id=72',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }
  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}

export async function getWinePageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=24&prop=PHOTOS&element_id=73',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }
  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}

export async function getWeddingsPageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=24&prop=PHOTOS&element_id=75',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }
  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}

export async function getEntetainmentsPageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=25&prop=PHOTOS',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }
  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}

export async function getSpaPageGallery(): Promise<Gallery | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.gallery.list?id=19&prop=PHOTOS',
  });

  const parsed = GalleryResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getGallery] Failed to parse response:', parsed.error);
    return null;
  }
  return {
    ...parsed.data.result,
    items: mapGalleryImagePath(parsed.data.result.items),
  };
}
