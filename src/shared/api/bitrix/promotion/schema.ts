import { z } from 'zod';

export const bitrixPromotionSchema = z.object({
  id: z.string(),
  title: z.string(),
  images: z.string(),
  allInclusive: z
    .object({
      icon: z.string(),
      text: z.string(),
    })
    .optional(),
  dateNumber: z.object({
    icon: z.string(),
    text: z.string(),
  }),
});

export const bitrixPromotionDetailSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  description: z.array(z.string()),
  highlight: z.string().optional(),
  image: z.string(),
});

export const bitrixPromotionListSchema = z.array(bitrixPromotionSchema);

export const bitrixPromotionResponseSchema = z.looseObject({
  result: z.object({
    items: bitrixPromotionListSchema,
  }),
});

export type BitrixPromotion = z.infer<typeof bitrixPromotionSchema>;
export type BitrixPromotionList = z.infer<typeof bitrixPromotionListSchema>;
export type BitrixPromotionResponse = z.infer<typeof bitrixPromotionResponseSchema>;
export type BitrixPromotionDetail = z.infer<typeof bitrixPromotionDetailSchema>;
