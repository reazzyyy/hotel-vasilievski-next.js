import { z } from 'zod';
import { TableSchema } from '@/shared/ui';

export const LeisureDetailPageSchema = z.object({
  title: z.string(),
  subtitle: z.string().nullable(),
  table: TableSchema,
  description: z.string(),
  images: z.array(z.string()),
});

export type LeisureDetailPage = z.infer<typeof LeisureDetailPageSchema>;
