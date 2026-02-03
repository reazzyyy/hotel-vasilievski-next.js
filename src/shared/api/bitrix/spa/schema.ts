import { z } from 'zod';
import { ServiceCardSchema } from '@/shared/ui/serviceCard/model';

// export type SpaProps = {
//   id: string;
//   images: string;
//   title: string;
//   alt?: string;
// };

// export type SpaPage = {
//   id: string;
//   title: string;
//   subtitle: string;
//   card: SpaDetailCard[];
//   subtext?: string;
// };

// export type SpaDetailCard = {
//   time?: string;
//   subtitle?: string;
// };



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
  })),
  subtext: z.string().optional(),
});

export const spaDetailPageResponseSchema = z.object({
  result: spaDetailPageSchema,
});


export type SpaResponse = z.infer<typeof spaResponseSchema>;
export type SpaDetailPage = z.infer<typeof spaDetailPageSchema>;
export type SpaDetailPageResponse = z.infer<typeof spaDetailPageResponseSchema>;
