import { bitrixRequest } from '@/shared/api';
import { FAQItemResponseSchema, type FAQItemResponse, type FAQItem } from './schema';

export async function getFAQItems(): Promise<FAQItem[]> {
  const data = await bitrixRequest<FAQItemResponse>({
    path: 'ozt1q2s403qu8s1w/mymenu.faq.list',
  });
  const parsed = FAQItemResponseSchema.safeParse(data);
  if (!parsed.success) {
    console.error('[getFAQItems] Failed to parse response:', parsed.error);
    return [];
  }
  return parsed.data?.result?.items ?? [];
}
