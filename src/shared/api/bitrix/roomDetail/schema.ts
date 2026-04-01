import { z } from 'zod';
import { ConditionsSchema } from '../conditions/schema';


const ImageSchema = z.object({
  id: z.string().optional(),
  src: z.string(),
  alt: z.string().optional(),
});

const ImagesListSchema = z.array(ImageSchema);

const ServiceSchema = z.object({
  id: z.string(),
  title: z.string(),
  icon: z.string(),
});

const ServicesListSchema = z.array(ServiceSchema);

const CharacteristicSchema = z.object({
  icon: z.string(),
  char_title: z.string(),
});

const CharacteristicListSchema = z.array(CharacteristicSchema);

const PriceSchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.string(),
});

const PricesListSchema = z.array(PriceSchema);

const InfoCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  services: ServicesListSchema,
});

const InfoCardListSchema = z.array(InfoCardSchema);

export const RentDetailDataSchema = z.object({
  images: ImagesListSchema,
  title: z.string(),
  description: z.string(),
  characteristics: CharacteristicListSchema,
  services: ServicesListSchema,
  prices: PricesListSchema,
  conditions: ConditionsSchema,
});

export const RentDetailDataResponseSchema = z.object({
  result: RentDetailDataSchema,
});

export type Image = z.infer<typeof ImageSchema>;
export type Service = z.infer<typeof ServiceSchema>;
export type Characteristic = z.infer<typeof CharacteristicSchema>;
export type Price = z.infer<typeof PriceSchema>;
export type InfoCard = z.infer<typeof InfoCardSchema>;
export type ImageList = z.infer<typeof ImagesListSchema>;
export type ServiceList = z.infer<typeof ServicesListSchema>;
export type CharacteristicList = z.infer<typeof CharacteristicListSchema>;
export type PriceList = z.infer<typeof PricesListSchema>;
export type InfoCardList = z.infer<typeof InfoCardListSchema>;
export type RentDetailData = z.infer<typeof RentDetailDataSchema>;
export type RentDetailDataResponse = z.infer<typeof RentDetailDataResponseSchema>;
