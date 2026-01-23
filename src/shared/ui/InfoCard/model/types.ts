import z from 'zod';

export const InfoCardSchema = z.object({
  id: z.string(),
  images: z.string(),
  title: z.string().optional(),
  date: z.string().optional(),
  className: z.string().optional(),
});


export type InfoCardProps = z.infer<typeof InfoCardSchema>;
