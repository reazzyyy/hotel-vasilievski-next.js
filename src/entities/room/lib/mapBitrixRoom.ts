import type { BitrixRoom } from '@/shared/api/bitrix';
import type { RoomCardData } from '../model';

// Используем ту же переменную что и в bitrixRequest
const BASE_URL = 'https://main.hotel-vasilevsky.ru';

// Маппинг CODE из Bitrix → category для фильтров
// Должны совпадать с ROOM_TABS в features/RoomFilters
const CODE_TO_CATEGORY: Record<string, string> = {
  standart: 'standart',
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
    { icon: '/_static/square.svg', title: '—' },
    { icon: '/_static/persons.svg', title: '—' },
  ];
}

/**
 * Преобразует данные номера из Bitrix в формат для RoomCard
 */
export function mapBitrixRoomToCard(room: BitrixRoom): RoomCardData {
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
export function mapBitrixRoomsToCards(rooms: BitrixRoom[]): RoomCardData[] {
  return rooms.filter((room) => room.isActive).map(mapBitrixRoomToCard);
}

