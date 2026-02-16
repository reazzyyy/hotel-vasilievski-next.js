import { z } from 'zod';
import { AccordionItemSchema } from '@shared/api/bitrix/faq';

export const PriceSchema = AccordionItemSchema.extend({
  table: z.string(),
});

export const PriceListSchema = z.array(PriceSchema);

export const PriceResponseSchema = z.object({ result: z.object({ items: PriceListSchema }) });

export type PriceResponse = z.infer<typeof PriceResponseSchema>;
export type Price = z.infer<typeof PriceSchema>;
export type PriceList = z.infer<typeof PriceListSchema>;
