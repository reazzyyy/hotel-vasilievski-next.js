import { bitrixRequest } from '@/shared/api';
import { SalesSlide, salesSlideResponseSchema } from './schema';

function entityToEmoji(entity: string): string {
  const code = Number(entity.replace(/[&#;]/g, ''));
  return String.fromCodePoint(code);
}

export async function getSalesSlides(): Promise<SalesSlide[]> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.herosales.list',
  });

  const parsed = salesSlideResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getSalesSlides] Failed to parse response:', parsed.error);
    return [];
  }

  return parsed.data.result.map((slide) => ({
    ...slide,
    emoji: slide.emoji ? entityToEmoji(slide.emoji) : null,
  }));
}
