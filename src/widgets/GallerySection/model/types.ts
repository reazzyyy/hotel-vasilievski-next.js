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

export type GalleryProps = {
  id: string;
  image: string;
  alt?: string;
  category?: string;
};

export const GALLERY_ITEMS: GalleryProps[] = [
  {
    id: '1',
    image: '/_static/gallery/gallery-1.png',
    category: 'hotel',
  },
  {
    id: '2',
    image: '/_static/gallery/gallery-1.png',
    category: 'hotel',
  },
  {
    id: '3',
    image: '/_static/gallery/gallery-1.png',
    category: 'restaurant',
  },
  {
    id: '4',
    image: '/_static/gallery/gallery-1.png',
    category: 'restaurant',
  },
  {
    id: '5',
    image: '/_static/gallery/gallery-1.png',
    category: 'restaurant',
  },
  {
    id: '6',
    image: '/_static/gallery/gallery-1.png',
    category: 'entertainment',
  },
  {
    id: '7',
    image: '/_static/gallery/gallery-1.png',
    category: 'entertainment',
  },
  {
    id: '8',
    image: '/_static/gallery/gallery-1.png',
    category: 'entertainment',
  },
  {
    id: '9',
    image: '/_static/gallery/gallery-1.png',
    category: 'cottage',
  },
  {
    id: '10',
    image: '/_static/gallery/gallery-1.png',
    category: 'cottage',
  },
];
