import { CardProps } from '@shared/ui/InfoCard/model';

export type InfoCardSectionProps = {
  cards: CardProps[];
  searchParams?: { page?: string };
  title?: string;
}

export const INFO_DATA: InfoCardSectionProps = {
  title: 'События',
}

export const EVENTS_DATA: CardProps[] = [
  {
    id: '1',
    date: '230 августа',
    title: '2Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '2',
    date: '330 августа',
    title: '3Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '3',
    date: '430 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '4',
    date: '430 августа',
    title: '4Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '5',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },

  {
    id: '6',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '7',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '8',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '9',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '10',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '11',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
  {
    id: '12',
    date: '30 августа',
    title: 'Провожаем лето с лабубу',
    images: '/_static/news/news-card-1.png',
    href: '/'
  },
];
