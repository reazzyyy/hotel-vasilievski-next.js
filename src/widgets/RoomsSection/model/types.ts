import type { Tab } from '@features/Tabs/model';
import { v4 as uuidv4 } from 'uuid';

export const ROOM_TABS: Tab[] = [
  {

    title: 'all',
    description: 'Все номера',
  },
  {

    title: 'standart',
    description: 'Стандарт',
  },
  {

    title: 'comfort',
    description: 'Комфорт',
  },
  {

    title: 'luxury',
    description: 'Люкс',
  },
  {

    title: 'apartments',
    description: 'Апартаменты',
  },
];
