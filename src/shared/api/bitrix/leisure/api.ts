import { bitrixRequest } from '@/shared/api';
import { LeisureCardsResponseSchema, type LeisureCardList } from './schema';
import { LeisureDetailResponseSchema, type LeisureDetailPage } from './schema';
import { mapEventsImagePath, mapImagesInArray } from '@shared/lib/mappers';


export async function getLeisureCards(): Promise<LeisureCardList | null> {
  const LEISURE_CARD_DATA = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.dosug.list',
  });

  const parsed = LeisureCardsResponseSchema.safeParse(LEISURE_CARD_DATA);

  if (!parsed.success) {
    console.error('[getLeisureCards] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result;
}

export async function getLeisureItemsBySlug(slug: string): Promise<LeisureDetailPage | null> {
  const LEISURE_DETAIL_DATA = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.dosug.detail?slug=' + slug,
  });

  console.log('RAW DETAIL DATA:', LEISURE_DETAIL_DATA);

  const parsed = LeisureDetailResponseSchema.safeParse(LEISURE_DETAIL_DATA);

  if (!parsed.success) {
    console.error(
      '[getLeisureItemsBySlug] Failed to parse response:',
      parsed.error
    );
    return null;
  }

  return { ...parsed.data.result, images: mapImagesInArray(parsed.data.result.images) };
}
