import { z } from 'zod';

// Тип для пункта меню
export type BitrixMenuItem = {
  TEXT: string;
  LINK: string;
  SELECTED?: boolean;
  CHILDREN: BitrixMenuItem[] | Record<string, BitrixMenuItem>;
};

// Схема для пункта меню с children (рекурсивная)
// CHILDREN может быть [] (пустой массив) или объект { "2": {...}, "3": {...} }
// SELECTED опционален (может отсутствовать в API)
export const bitrixMenuItemSchema: z.ZodType<BitrixMenuItem> = z.object({
  TEXT: z.string(),
  LINK: z.string(),
  SELECTED: z.boolean().optional(),
  CHILDREN: z.union([
    z.array(z.lazy(() => bitrixMenuItemSchema)),
    z.record(z.string(), z.lazy(() => bitrixMenuItemSchema)),
  ]),
}).passthrough();

// Схема ответа от Bitrix API
export const bitrixMenuResponseSchema = z.object({
  result: z.array(bitrixMenuItemSchema),
}).passthrough();

// Алиас для совместимости
export const bitrixMenuSchema = bitrixMenuResponseSchema;

// Типы
export type BitrixMenuResponse = z.infer<typeof bitrixMenuResponseSchema>;

// Нормализованный тип для использования в компонентах
export type MenuItem = {
  text: string;
  link: string;
  selected: boolean;
  children: MenuItem[];
};

// Функция для преобразования Bitrix формата в удобный
export function normalizeMenuItem(item: BitrixMenuItem): MenuItem {
  const children = Array.isArray(item.CHILDREN)
    ? item.CHILDREN.map(normalizeMenuItem)
    : Object.values(item.CHILDREN).map(normalizeMenuItem);

  return {
    text: item.TEXT,
    link: item.LINK,
    selected: item.SELECTED ?? false, // дефолт false если отсутствует
    children,
  };
}

export function normalizeMenu(items: BitrixMenuItem[]): MenuItem[] {
  return items.map(normalizeMenuItem);
}
