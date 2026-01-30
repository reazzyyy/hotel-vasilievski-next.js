import { z } from 'zod';
import { InfoCardSchema } from '@shared/ui/InfoCard/model/types';


export const NewsCardSchema = z.array(InfoCardSchema);

export const NewsResponseSchema = z.object({
  result: z.array(InfoCardSchema),
});

export const NewsPerPageSchema = z.object({
  items: z.array(InfoCardSchema),
  totalPages: z.number(),
});

export const NewsResponsePerPageSchema = z.object({
  result: NewsPerPageSchema,
});

export const NewsDetailPageSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  subtitle: z.string(),
  description: z.array(z.string()).optional(),
  image: z.string(),
  highlight: z.string().optional(),
});

export const NewsDetailPageResponseSchema = z.object({
  result: NewsDetailPageSchema,
});

export type NewsCard = z.infer<typeof NewsCardSchema>;
export type NewsResponse = z.infer<typeof NewsResponseSchema>;
export type NewsPerPage = z.infer<typeof NewsPerPageSchema>;
export type NewsResponsePerPage = z.infer<typeof NewsResponsePerPageSchema>;
export type NewsDetailPage = z.infer<typeof NewsDetailPageSchema>;
export type NewsDetailPageResponse = z.infer<typeof NewsDetailPageResponseSchema>;
