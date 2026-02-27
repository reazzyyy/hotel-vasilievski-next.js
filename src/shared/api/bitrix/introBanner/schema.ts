import { z } from 'zod';

const introModalBannerPropsSchema = z.object({
  id: z.string(),
  image: z.string(),
  title: z.string(),
  date: z.object({ icon: z.string(), text: z.string() }),
  subTitle: z.string().nullish(),
  advantages: z.array(z.object({ icon: z.string(), text: z.string() })),
  price: z.string(),
  subText: z.string().nullish(),
});

export const introModalBannerResponseSchema = z.object({
  result: z.array(introModalBannerPropsSchema),
});

export const introModalBannerSliderPropsSchema = z.object({
  cards: z.array(introModalBannerPropsSchema),
});

export type IntroModalBannerProps = z.infer<typeof introModalBannerPropsSchema>;
export type IntroModalBannerSliderProps = z.infer<typeof introModalBannerSliderPropsSchema>;
