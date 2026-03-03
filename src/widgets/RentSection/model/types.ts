// src/widgets/RentSection/model/types.ts

// Типы для табов и карточек
export interface RentTab {
  id: string;
  label: string;
  alias_ru?: string;
}

export interface RoomCardData {
  id: string;
  category: string;
  alias: string; 
  alias_ru: string;
  title: string;
  description: string;
  characteristics: { icon: string; title: string }[];
  images: string[];
  price: string;
}

// Props для компонента RentSection
export interface RentSectionClientProps {
  items: RoomCardData[];
  tabs: RentTab[];
  isTouchDevice?: boolean;
  isMobile?: boolean;
}

// Константа с табами (id = category)
export const RENT_TABS: RentTab[] = [
  { id: 'all', label: 'Все номера', alias_ru: 'Все номера' },
  { id: 'popular', label: 'Популярные', alias_ru: 'Популярные' },
  { id: 'standart', label: 'Стандарт', alias_ru: 'Стандарт' },
  { id: 'junior_suit', label: 'Джуниор Сюит', alias_ru: 'Джуниор Сюит' },
  { id: 'comfort', label: 'Комфорт', alias_ru: 'Комфорт' },
  { id: 'luxe', label: 'Люкс', alias_ru: 'Люкс' },
  { id: 'apartments', label: 'Апартаменты', alias_ru: 'Апартаменты' },
  { id: 'suit_villa', label: 'Сюит Вилла', alias_ru: 'Сюит Вилла' },
];
