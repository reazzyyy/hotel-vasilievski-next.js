import { z } from 'zod';

// Схема сырых данных из Bitrix (как приходит с API)
export const bitrixRoomRawSchema = z.object({
  SORT: z.string(),
  ID: z.string(),
  TIMESTAMP_X: z.string(),
  DATE_CREATE: z.string(),
  IBLOCK_ID: z.string(),
  IBLOCK_SECTION_ID: z.string().nullable(),
  ACTIVE: z.string(),
  NAME: z.string(),
  PREVIEW_PICTURE: z.string().nullable(),
  PREVIEW_TEXT: z.string().nullable(),
  PREVIEW_TEXT_TYPE: z.string(),
  DETAIL_PICTURE: z.string().nullable(),
  DETAIL_TEXT: z.string().nullable(),
  DETAIL_TEXT_TYPE: z.string(),
  CODE: z.string(),
  EXTERNAL_ID: z.string(),
  DETAIL_PAGE_URL: z.string(),
  PROPERTY_FORM_QUESTION: z.string().nullable(),
  PROPERTY_FORM_ORDER: z.string().nullable(),
  PROPERTY_PRICE: z.string().nullable(),
  PROPERTY_PRICEOLD: z.string().nullable(),
  PROPERTY_PRICE_WEEKEND: z.string().nullable(),
  PROPERTY_PRICE_WEEKEND_OLD: z.string().nullable(),
  PROPERTY_PHOTOS: z.array(z.string()).nullable(),
  PROPERTY_SIZE_ZHILAYA: z.string().nullable(),
  PROPERTY_DOCUMENTS: z.union([z.string(), z.array(z.string())]).nullable(),
  PROPERTY_BIG_PHOTOS: z.array(z.string()).nullable(),
  PROPERTY_TIZERS: z.union([z.string(), z.array(z.string())]).nullable(),
  PROPERTY_STIKERS: z.array(z.string().nullable()).nullable(),
  PROPERTY_SLEEP_ROOM: z.string().nullable(),
  PROPERTY_PLANIROVKA: z.array(z.string().nullable()).nullable(),
  PROPERTY_ADD_GALLERY: z.array(z.string()).nullable(),
  PROPERTY_GALLERY_NAME: z.string().nullable(),
  PROPERTY_ADD_GALLERY_NAME: z.string().nullable(),
});

// Ответ от API Bitrix
export const bitrixRoomApiResponseSchema = z.object({
  result: z.array(bitrixRoomRawSchema),
});

// Функция для парсинга цены из строки "7 900" -> 7900
const parsePrice = (priceStr: string | null): number | null => {
  if (!priceStr) return null;
  const cleaned = priceStr.replace(/\s/g, '');
  const parsed = parseInt(cleaned, 10);
  return isNaN(parsed) ? null : parsed;
};

// Трансформированная схема для использования в приложении
export const bitrixRoomSchema = z.object({
  id: z.string(),
  sort: z.number(),
  name: z.string(),
  code: z.string(),
  isActive: z.boolean(),
  previewText: z.string(),
  previewPicture: z.string().nullable(),
  detailText: z.string().nullable(),
  detailTextType: z.enum(['text', 'html']),
  detailPageUrl: z.string(),
  price: z.number().nullable(),
  priceOld: z.number().nullable(),
  priceWeekend: z.number().nullable(),
  priceWeekendOld: z.number().nullable(),
  photos: z.array(z.string()),
  galleryName: z.string().nullable(),
  stickers: z.array(z.string()),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const bitrixRoomListSchema = z.array(bitrixRoomSchema);

// Типы
export type BitrixRoomRaw = z.infer<typeof bitrixRoomRawSchema>;
export type BitrixRoomApiResponse = z.infer<typeof bitrixRoomApiResponseSchema>;
export type BitrixRoom = z.infer<typeof bitrixRoomSchema>;
export type BitrixRoomListResponse = z.infer<typeof bitrixRoomListSchema>;

// Функция трансформации сырых данных в нормализованный формат
export function transformBitrixRoom(raw: BitrixRoomRaw): BitrixRoom {
  return {
    id: raw.ID,
    sort: parseInt(raw.SORT, 10) || 0,
    name: raw.NAME,
    code: raw.CODE,
    isActive: raw.ACTIVE === 'Y',
    previewText: raw.PREVIEW_TEXT || '',
    previewPicture: raw.PREVIEW_PICTURE,
    detailText: raw.DETAIL_TEXT,
    detailTextType: raw.DETAIL_TEXT_TYPE === 'html' ? 'html' : 'text',
    detailPageUrl: raw.DETAIL_PAGE_URL,
    price: parsePrice(raw.PROPERTY_PRICE),
    priceOld: parsePrice(raw.PROPERTY_PRICEOLD),
    priceWeekend: parsePrice(raw.PROPERTY_PRICE_WEEKEND),
    priceWeekendOld: parsePrice(raw.PROPERTY_PRICE_WEEKEND_OLD),
    photos: raw.PROPERTY_PHOTOS?.filter(Boolean) || [],
    galleryName: raw.PROPERTY_GALLERY_NAME,
    stickers: raw.PROPERTY_STIKERS?.filter((s): s is string => s !== null) || [],
    createdAt: raw.DATE_CREATE,
    updatedAt: raw.TIMESTAMP_X,
  };
}

// Функция трансформации массива
export function transformBitrixRooms(rawRooms: BitrixRoomRaw[]): BitrixRoom[] {
  return rawRooms.map(transformBitrixRoom).sort((a, b) => a.sort - b.sort);
}
