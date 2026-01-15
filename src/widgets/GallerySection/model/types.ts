import { v4 as uuidv4 } from 'uuid';
import type { Tab } from '@features/Tabs/model';

export const GALLERY_TABS: Tab[] = [
  {
    id: uuidv4(),
    title: 'all',
    description: 'Все фото',
  },
  {
    id: uuidv4(),
    title: 'hotel',
    description: 'Территория отеля',
  },
  {
    id: uuidv4(),
    title: 'cottage',
    description: 'Коттеджи',
  },
  {
    id: uuidv4(),
    title: 'restaurant',
    description: 'Ресторанно-банкетный комплекс',
  },
  {
    id: uuidv4(),
    title: 'entertainment',
    description: 'Развлечения и загородный отдых',
  },
];
