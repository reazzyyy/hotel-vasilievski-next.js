import { z } from 'zod';

// Базовая схема пункта меню (без children для рекурсии)
const menuItemBaseSchema = z.object({
  TEXT: z.string(),
  LINK: z.string(),
  SELECTED: z.boolean(),
});

// Схема для пункта меню с children
// CHILDREN может быть [] (пустой массив) или объект { "2": {...}, "3": {...} }
export const bitrixMenuItemSchema: z.ZodType<BitrixMenuItem> = menuItemBaseSchema.extend({
  CHILDREN: z.union([
    z.array(z.never()).length(0), // пустой массив []
    z.record(z.string(), z.lazy(() => bitrixMenuItemSchema)), // объект с children
  ]),
});

// Схема ответа от Bitrix API
export const bitrixMenuResponseSchema = z.object({
  result: z.array(bitrixMenuItemSchema),
  time: z.object({
    start: z.number(),
    finish: z.number(),
    duration: z.number(),
    processing: z.number(),
    date_start: z.string(),
    date_finish: z.string(),
  }),
});

// Схема только для массива меню (без метаданных time)
export const bitrixMenuSchema = bitrixMenuResponseSchema;

// Типы
export type BitrixMenuItem = z.infer<typeof menuItemBaseSchema> & {
  CHILDREN: [] | Record<string, BitrixMenuItem>;
};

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
    ? []
    : Object.values(item.CHILDREN).map(normalizeMenuItem);

  return {
    text: item.TEXT,
    link: item.LINK,
    selected: item.SELECTED,
    children,
  };
}

export function normalizeMenu(items: BitrixMenuItem[]): MenuItem[] {
  return items.map(normalizeMenuItem);
}


