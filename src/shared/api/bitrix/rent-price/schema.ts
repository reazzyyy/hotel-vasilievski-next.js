import { z } from 'zod';

export const RentPricePeriodSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const RentPriceRowSchema = z.object({
  category: z.string(),
  capacity: z.string().optional(),
  prices: z.array(z.number()),
});

export const RentPriceChildSchema = z.object({
  label: z.string(),
  value: z.union([z.string(), z.number()]),
});

export const RentPriceSchema = z.object({
  title: z.string(),
  periods: z.array(RentPricePeriodSchema),
  rows: z.array(RentPriceRowSchema),
  children: z.array(RentPriceChildSchema),
});

export type RentPrice = z.infer<typeof RentPriceSchema>;
