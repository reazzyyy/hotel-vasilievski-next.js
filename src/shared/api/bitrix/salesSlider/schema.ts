import { z } from 'zod';

export const salesSlideSchema = z.object({
  emoji: z.string().nullable().optional(),
  label: z.string(),
  title: z.string(),
  description: z.string(),
  link: z.string(),
});

export const salesSlideResponseSchema = z.object({
  result: z.array(salesSlideSchema),
});

export type SalesSlide = z.infer<typeof salesSlideSchema>;
export type SalesSlideResponse = z.infer<typeof salesSlideResponseSchema>;
