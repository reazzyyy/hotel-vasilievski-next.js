import { bitrixRequest } from '@/shared/api';
import { AccordionItemResponseSchema, type AccordionItemResponse, type AccordionItem } from './schema';

export async function getAccordionItems(): Promise<AccordionItem[]> {
  const data = await bitrixRequest<AccordionItemResponse>({
    path: 'ozt1q2s403qu8s1w/mymenu.faq.list',
  });
  const parsed = AccordionItemResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getAccordionItems] Failed to parse response:', parsed.error);
    return [];
  }
  return parsed.data?.result?.items ?? [];
}
