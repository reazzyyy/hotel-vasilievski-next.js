import { z } from 'zod';

const ServiceSchema = z.object({
  id: z.string(),
  title: z.string(),
  icon: z.string(),
});

const CharacteristicsSchema = z.object({
  area: z.string(),
  guests: z.string(),
});

const PriceSchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.string(),
});

const InfoCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  services: z.array(ServiceSchema),
});

export const RentDetailDataSchema = z.object({
  images: z.array(z.string()),
  title: z.string(),
  description: z.string(),
  characteristics: CharacteristicsSchema,
  services: z.array(ServiceSchema),
  prices: z.array(PriceSchema),
  info: z.object({
    title: z.string(),
    description: z.string(),
    characteristics: CharacteristicsSchema,
    cards: z.array(InfoCardSchema),
  }),
});

export const RentDetailDataResponseSchema = z.object({
  result: RentDetailDataSchema,
});

export type RentDetailData = z.infer<typeof RentDetailDataSchema>;
export type RentDetailDataResponse = z.infer<typeof RentDetailDataResponseSchema>;
