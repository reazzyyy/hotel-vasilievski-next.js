import { z } from 'zod';


export const HomePageAboutSchema = z.object({
  title: z.string(),
  description: z.string(),
  info: z.array(z.object({
    title: z.object({
      value: z.string(),
      unit: z.string(),
    }),
    description: z.string(),
  })),
  images: z.array(z.object({
    id: z.string(),
    src: z.string(),
    alt: z.string().optional(),
  })),
});

export type HomePageAbout = z.infer<typeof HomePageAboutSchema>;

export const HomePageAboutResponseSchema = z.object({
  result: HomePageAboutSchema,
});
