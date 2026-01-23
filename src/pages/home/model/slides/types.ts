export type Slide = {
  emoji: string;
  label: string;
  title: string;
  description: string;
  link: string;
};

export const SLIDES: Slide[] = [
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
