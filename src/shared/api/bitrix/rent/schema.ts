import { z } from 'zod';
import { ConditionsSchema } from '../conditions/schema';

export const RentPageSchema = z.object({
  pricesTable: z.string(),
  conditions: ConditionsSchema,
});

export const RentPageResponseSchema = z.object({ result: RentPageSchema });

export type RentPageResponse = z.infer<typeof RentPageResponseSchema>;
export type RentPage = z.infer<typeof RentPageSchema>;
