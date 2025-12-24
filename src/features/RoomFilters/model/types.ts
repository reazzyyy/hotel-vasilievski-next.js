import { v4 as uuidv4 } from 'uuid';

export type RoomTab = {
  id: string;
  title: string;
  description: string;
};

export const ROOM_TABS: RoomTab[] = [
  {
    id: uuidv4(),
    title: 'all',
    description: 'Популярные',
  },
  {
    id: uuidv4(),
    title: 'standart',
    description: 'Стандарт',
  },
  {
    id: uuidv4(),
    title: 'comfort',
    description: 'Комфорт',
  },
  {
    id: uuidv4(),
    title: 'luxury',
    description: 'Люкс',
  },
];

