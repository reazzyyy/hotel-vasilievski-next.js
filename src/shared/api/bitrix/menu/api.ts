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
    console.error('[getMenu] API error: BITRIX_BASE_URL not set or request failed');
    return null;
  }

  // Логируем сырые данные для отладки
  console.log('[getMenu] Сырые данные:', JSON.stringify(data, null, 2));

  const parsed = bitrixMenuSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getMenu] Ошибка валидации:', JSON.stringify(parsed.error.issues, null, 2));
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
    console.error('[getMenuRaw] API error: BITRIX_BASE_URL not set or request failed');
    return null;
  }

  const parsed = bitrixMenuSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getMenuRaw] Ошибка валидации:', parsed.error.issues);
    return null;
  }

  return parsed.data;
}