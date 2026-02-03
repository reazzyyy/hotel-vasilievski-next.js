import z from 'zod';

export const InfoCardSchema = z.object({
  id: z.string(),
  slug: z.string().optional(),
  images: z.string(),
  title: z.string().optional(),
  date: z.string().optional(),
});

export const InfoCardsListSchema = z.array(InfoCardSchema);



export type InfoCardProps = z.infer<typeof InfoCardSchema>;
export type InfoCardsList = z.infer<typeof InfoCardsListSchema>;
