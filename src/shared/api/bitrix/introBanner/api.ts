import { bitrixRequest } from '@/shared/api';
import { introModalBannerResponseSchema, IntroModalBannerSliderProps, introModalBannerSliderPropsSchema } from './schema';

export async function getIntroModalBannerData(): Promise<IntroModalBannerSliderProps> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.introbanner.list',
  });

  console.log(data);

  const parsed = introModalBannerResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getIntroModalBannerSlider] Failed to parse response:', parsed.error);
    return { cards: [] };
  }

  return { cards: parsed.data.result };
}
