import { z } from 'zod';

export const AccordionItemSchema = z.object({
  itemId: z.number(),
  title: z.string(),
  answer: z.string(),
});

export const AccordionItemResponseSchema = z.object({
  result: z.object({
    items: z.array(AccordionItemSchema),
  }),
});
export type AccordionItem = z.infer<typeof AccordionItemSchema>;
export type AccordionItemPropsSchema = z.infer<typeof AccordionItemSchema>;
export type AccordionItemResponse = z.infer<typeof AccordionItemResponseSchema>;
