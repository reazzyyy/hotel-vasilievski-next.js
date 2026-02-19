import { z } from 'zod';

export const LeisureCardSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  href: z.string(),
  images: z.string(),
});

export const TableSchema = z.object({
  TEXT: z.string().nullish(),    
  TYPE: z.string().optional()
});

export const LeisureCardListSchema = z.array(LeisureCardSchema);

export const LeisureDetailPageSchema = z.object({
  title: z.string(),
  subtitle: z.string().nullish(),
  card: z.array(z.object({
    time: z.string().optional(),
    subtitle: z.string().optional(),
  })).optional(),
  subtext: z.string().optional(),
  table: TableSchema.nullish(),
  description: z.string().nullish(),
  images: z.array(z.string()),
});

export const LeisureDetailResponseSchema = z.object({
  result: LeisureDetailPageSchema,
  time: z.unknown().optional(),
});

export const LeisureCardsResponseSchema = z.object({
  result: LeisureCardListSchema,
  time: z.unknown().optional(),
});


export type LeisureCard = z.infer<typeof LeisureCardSchema>
export type LeisureCardList = z.infer<typeof LeisureCardListSchema>
export type LeisureDetailPage = z.infer<typeof LeisureDetailPageSchema>;
export type LeisureCardsResponse = z.infer<typeof LeisureCardsResponseSchema>
export type LeisureResponse = z.infer<typeof LeisureDetailResponseSchema>
