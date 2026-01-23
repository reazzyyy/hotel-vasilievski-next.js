import type { Tab } from '@features/Tabs/model';
import { v4 as uuidv4 } from 'uuid';

export const ROOM_TABS: Tab[] = [
  {
    id: uuidv4(),
    title: 'all',
    description: 'Все номера',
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
  {
    id: uuidv4(),
    title: 'apartments',
    description: 'Апартаменты',
  },
];
