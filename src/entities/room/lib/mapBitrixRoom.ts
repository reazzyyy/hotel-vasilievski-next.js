import type { BitrixRoom } from '@/shared/api/bitrix';
import type { RoomCardProps } from '../model';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

// Маппинг CODE из Bitrix → category для фильтров
const CODE_TO_CATEGORY: Record<string, string> = {
  standart: 'standard',
  komfort: 'comfort',
  lyuks: 'luxury',
  apartamenty: 'apartments',
};

// Форматирование цены
function formatPrice(price: number | null): string {
  if (!price) return '';
  return `от ${price.toLocaleString('ru-RU')} ₽`;
}

// Преобразование URL фотографий (добавляем базовый URL если нужно)
function mapPhotos(photos: string[]): string[] {
  return photos.map((photo) => {
    if (photo.startsWith('http')) return photo;
    return `${BASE_URL}${photo}`;
  });
}

// Пока characteristics нет в API, используем заглушки
// TODO: Добавить реальные данные когда появятся в API
function getDefaultCharacteristics(): { icon: string; title: string }[] {
  return [
    { icon: '/square.svg', title: '—' },
    { icon: '/persons.svg', title: '—' },
  ];
}

/**
 * Преобразует данные номера из Bitrix в формат для RoomCard
 */
export function mapBitrixRoomToCard(room: BitrixRoom): Omit<RoomCardProps, 'isTouchDevice' | 'isMobile'> {
  return {
    id: room.id,
    category: CODE_TO_CATEGORY[room.code] || room.code,
    title: room.name,
    description: room.previewText,
    characteristics: getDefaultCharacteristics(),
    images: mapPhotos(room.photos),
    price: formatPrice(room.price),
  };
}

/**
 * Преобразует массив номеров из Bitrix
 */
export function mapBitrixRoomsToCards(
  rooms: BitrixRoom[]
): Omit<RoomCardProps, 'isTouchDevice' | 'isMobile'>[] {
  return rooms.filter((room) => room.isActive).map(mapBitrixRoomToCard);
}

