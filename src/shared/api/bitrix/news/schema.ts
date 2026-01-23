import { z } from 'zod';
import { InfoCardSchema } from '@shared/ui/InfoCard/model/types';


export const NewsCardSchemaResponseSchema = z.array(InfoCardSchema);
export const bitrixNewsResponseSchema = z.object({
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
  title: z.string(),
  subtitle: z.string(),
  description: z.array(z.string()),
  image: z.string(),
});

export type NewsCardSchemaResponseSchema = z.infer<typeof NewsCardSchemaResponseSchema>;
export type bitrixNewsResponseSchema = z.infer<typeof bitrixNewsResponseSchema>;
export type NewsPerPage = z.infer<typeof NewsPerPageSchema>;
export type NewsResponsePerPage = z.infer<typeof NewsResponsePerPageSchema>;
export type NewsDetailPage = z.infer<typeof NewsDetailPageSchema>;
