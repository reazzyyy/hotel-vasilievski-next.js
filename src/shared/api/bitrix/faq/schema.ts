import { z } from 'zod';

export const FAQItemSchema = z.object({
  itemId: z.number(),
  title: z.string(),
  answer: z.string(),
});

export const FAQItemResponseSchema = z.object({
  result: z.object({
    items: z.array(FAQItemSchema),
  }),
});
export type FAQItem = z.infer<typeof FAQItemSchema>;
export type FAQItemPropsSchema = z.infer<typeof FAQItemSchema>;
export type FAQItemResponse = z.infer<typeof FAQItemResponseSchema>;
