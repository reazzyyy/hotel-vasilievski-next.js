import { z } from 'zod';


export const ReviewCardSchema = z.object({
  id: z.string(),
  images: z.array(z.string()).optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  rating: z.number().optional(),
  date: z.string().optional(),
  author: z.string().optional(),
  authorImage: z.string().optional(),
  link: z.string().optional(),
});

export const ReviewCardResponseSchema = z.object({
  result: z.array(ReviewCardSchema),
});

export type ReviewCardProps = z.infer<typeof ReviewCardSchema>;
export type ReviewCardResponse = z.infer<typeof ReviewCardResponseSchema>;
