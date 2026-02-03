import type { SalesSlide } from '@shared/api/bitrix/salesSlider';

export type Slide = SalesSlide;

export const SLIDES: SalesSlide[] = [
  {
    emoji: '🔥',
    label: 'Акция',
    title: 'Продлеваем лето',
    description: '«Всё включено» на 2-е суток от 17 000₽!',
    link: '/reviews',
  },
  {
    emoji: '🌟',
    label: 'Новинка',
    title: 'Новый отдых',
    description: 'Отдых на природе с комфортом!',
    link: '/reviews',
  },
  {
    emoji: '💥',
    label: 'Скидка',
    title: 'Летние скидки',
    description: 'Сэкономь до 20% на бронировании!',
    link: '/reviews',
  },
];
