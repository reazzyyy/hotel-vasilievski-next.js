import { bitrixRequest } from '@/shared/api';
import {
  bitrixMenuSchema,
  normalizeMenu,
  type MenuItem,
  type BitrixMenuResponse,
} from './schema';

/**
 * Получение меню из Bitrix API
 * @returns Нормализованный массив пунктов меню или null при ошибке
 */
export async function getMenu(): Promise<MenuItem[] | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.menu.get',
    revalidate: 30, // кэш на 30 секунд
    tags: ['menu'],
  });

  if (data === null) {
    console.error('Menu API error: BITRIX_API_URL not set or request failed');
    return null;
  }

  const parsed = bitrixMenuSchema.safeParse(data);

  if (!parsed.success) {
    console.error('Menu parse error:', parsed.error.flatten());
    return null;
  }

  return normalizeMenu(parsed.data.result);
}

/**
 * Получение сырого ответа Bitrix (если нужны метаданные time)
 */
export async function getMenuRaw(): Promise<BitrixMenuResponse | null> {
  const data = await bitrixRequest<unknown>({
    path: 't7cb2t5zkmm04yzc/mymenu.menu.get',
    revalidate: 30,
    tags: ['menu'],
  });

  if (data === null) {
    console.error('Menu API error: BITRIX_API_URL not set or request failed');
    return null;
  }

  const parsed = bitrixMenuSchema.safeParse(data);

  if (!parsed.success) {
    console.error('Menu parse error:', parsed.error.flatten());
    return null;
  }

  return parsed.data;
}