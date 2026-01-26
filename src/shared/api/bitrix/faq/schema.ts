import { z } from 'zod';

export const AccordionItemSchema = z.object({
  itemId: z.number(),
  title: z.string(),
  answer: z.string(),
});

export const FAQItemResponseSchema = z.object({
  result: z.object({
    items: z.array(AccordionItemSchema),
  }),
});
export type FAQItemSchema = z.infer<typeof AccordionItemSchema>;
export type AccordionItem = z.infer<typeof AccordionItemSchema>;
export type FAQItemResponse = z.infer<typeof FAQItemResponseSchema>;
