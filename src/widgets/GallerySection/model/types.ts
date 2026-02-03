import { v4 as uuidv4 } from 'uuid';
import type { Tab } from '@features/Tabs/model';
import type { GalleryItem } from '@shared/api/bitrix/gallerey/';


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

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    image: '/_static/gallery/gallery-1.png',
    category: 'hotel',
    alt: 'Фотография территории отеля',
  },
  {
    id: '2',
    image: '/_static/gallery/gallery-1.png',
    category: 'hotel',
    alt: 'Фотография территории отеля',
  },
  {
    id: '3',
    image: '/_static/gallery/gallery-1.png',
    category: 'restaurant',
    alt: 'Фотография ресторана',
  },
  {
    id: '4',
    image: '/_static/gallery/gallery-1.png',
    category: 'restaurant',
    alt: 'Фотография ресторана',
  },
  {
    id: '5',
    image: '/_static/gallery/gallery-1.png',
    category: 'restaurant',
    alt: 'Фотография ресторана',
  },
  {
    id: '6',
    image: '/_static/gallery/gallery-1.png',
    category: 'entertainment',
    alt: 'Фотография развлечений',
  },
  {
    id: '7',
    image: '/_static/gallery/gallery-1.png',
    category: 'entertainment',
    alt: 'Фотография развлечений',
  },
  {
    id: '8',
    image: '/_static/gallery/gallery-1.png',
    category: 'entertainment',
    alt: 'Фотография развлечений',
  },
  {
    id: '9',
    image: '/_static/gallery/gallery-1.png',
    category: 'cottage',
    alt: 'Фотография коттеджа',
  },
  {
    id: '10',
    image: '/_static/gallery/gallery-1.png',
    category: 'cottage',
    alt: 'Фотография коттеджа',
  },
];
