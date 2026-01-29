import { v4 as uuidv4 } from 'uuid';
import type { Tab } from '@features/Tabs/model';
import type { GalleryItemProps } from '@shared/ui/galleryItem/model';

export const GALLERY_TABS: Tab[] = [
  {

    title: 'all',
    description: 'Все фото',
  },
  {

    title: 'hotel',
    description: 'Территория отеля',
  },
  {

    title: 'cottage',
    description: 'Коттеджи',
  },
  {

    title: 'restaurant',
    description: 'Ресторанно-банкетный комплекс',
  },
  {

    title: 'entertainment',
    description: 'Развлечения и загородный отдых',
  },
];

export const GALLERY_ITEMS: GalleryItemProps[] = [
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
