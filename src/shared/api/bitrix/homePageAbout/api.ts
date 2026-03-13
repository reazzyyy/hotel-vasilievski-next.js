import { bitrixRequest } from '@/shared/api';
import { HomePageAbout, HomePageAboutResponseSchema } from './schema';

export async function getHomePageAbout(): Promise<HomePageAbout> {
  const data = await bitrixRequest({
    path: 't7cb2t5zkmm04yzc/mymenu.about.main',
  });

  const parsed = HomePageAboutResponseSchema.safeParse(data);

  if (!parsed.success) {
    return {
      title: '',
      description: '',
      info: [],
      images: [],
    };
  }

  return {
    ...parsed.data.result,
    images: parsed.data.result.images.map((image) => ({
      ...image,
      src: process.env.NEXT_PUBLIC_SITE_BASE_URL + image.src,
    })),
  };
}
