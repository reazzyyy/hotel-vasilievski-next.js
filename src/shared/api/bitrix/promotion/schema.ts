import { z } from 'zod';
import { ServiceCardSchema } from '@/shared/ui/serviceCard/model';

// export const PromotionSchema = z.object({
//   id: z.string(),
//   title: z.string(),
//   images: z.string(),
//   allInclusive: z
//     .object({
//       icon: z.string(),
//       text: z.string(),
//     })
//     .optional(),
//   dateNumber: z.object({
//     icon: z.string(),
//     text: z.string(),
//   }),
// });



export const PromotionDetailPageSchema = z.looseObject({
  title: z.string(),
  subtitle: z.string().nullable(),
  description: z.array(z.string()).nullish(),
  highlight: z.string().optional().nullable(),
  image: z.string(),
});


export const PromotionDetailPageResponseSchema = z.object({
  result: PromotionDetailPageSchema,
});

export const PromotionListSchema = z.array(ServiceCardSchema);

export const PromotionResponseSchema = z.looseObject({
  result: z.object({
    items: PromotionListSchema,
  }),
});

export const PromotionPerPageSchema = z.object({
  items: PromotionListSchema,
  totalPages: z.number(),
});

export const PromotionResponsePerPageSchema = z.looseObject({
  result: PromotionPerPageSchema,
});

export type Promotion = z.infer<typeof ServiceCardSchema>;
export type PromotionList = z.infer<typeof PromotionListSchema>;
export type PromotionResponse = z.infer<typeof PromotionResponseSchema>;
export type PromotionDetailPage = z.infer<typeof PromotionDetailPageSchema>;
export type PromotionResponsePerPage = z.infer<typeof PromotionResponsePerPageSchema>;
export type PromotionPerPage = z.infer<typeof PromotionPerPageSchema>;
export type PromotionDetailPageResponse = z.infer<typeof PromotionDetailPageResponseSchema>;
