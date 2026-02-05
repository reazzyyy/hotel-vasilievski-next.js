import { z } from 'zod';
import { ServiceCardSchema } from '@/shared/ui/serviceCard/model';
import { GalleryItemsListSchema } from '@shared/api/bitrix/gallery';



export const spaResponseSchema = z.object({
  result: z.array(ServiceCardSchema),
});

export const spaDetailPageSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  card: z.array(z.object({
    time: z.string().optional(),
    subtitle: z.string().optional(),
  })).optional(),
  subtext: z.string().optional(),
  images: GalleryItemsListSchema.nullish(),
});

export const spaDetailPageResponseSchema = z.object({
  result: spaDetailPageSchema,
});

export type SpaResponse = z.infer<typeof spaResponseSchema>;
export type SpaDetailPage = z.infer<typeof spaDetailPageSchema>;
export type SpaDetailPageResponse = z.infer<typeof spaDetailPageResponseSchema>;
