import { bitrixRequest } from '@/shared/api';
import { FooterResponseSchema, type FooterBlockList } from './schema';

export async function getFooter(): Promise<FooterBlockList | null> {

  const FOOTER_DATA = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.menu.footer',
  });

  const parsed = FooterResponseSchema.safeParse(FOOTER_DATA);

  if (!parsed.success) {
    console.error('[getFooter] Failed to parse response:', parsed.error);
    return null;
  }

  return parsed.data.result;
}
