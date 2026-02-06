
export type HeroImage = {
  id: string;
  src: string;
  alt?: string;
};

export type HeroImageGallery = {
  id: string;
  image: string;
  alt?: string;
};

export type HeroSectionSliderProps = {
  images: HeroImage[];
}


export const HERO_IMAGES_DATA: HeroImage[] = [
    {
      id: '1',
      src: '/_static/entertainments/slide-1.png',
      alt: 'Мероприятия',
    },
    {
      id: '2',
      src: '/_static/about-hotel/about-card-2.png',
      alt: 'Коттедж зимой',
    },
    {
      id: '3',
      src: '/_static/about-hotel/about-card-3.png',
      alt: 'Мероприятия',
    },
    {
      id: '4',
      src: '/_static/about-hotel/about-card-4.png',
      alt: 'Сцена мероприятия',
    },
    {
      id: '5',
      src: '/_static/about-hotel/about-card-5.png',
      alt: 'Аллея',
    }
];

export const HERO_IMAGES_DATA_ALL: HeroImageGallery[] = [
  {
    id: '1',
    image: '/_static/entertainments/entertainments-1.png',
    alt: 'Мероприятия',
  },
  {
    id: '2',
    image: '/_static/entertainments/entertainments-2.png',
    alt: 'Мероприятия',
  },
  {
    id: '3',
    image: '/_static/entertainments/entertainments-3.png',
    alt: 'Мероприятия',
  },
  {
    id: '4',
    image: '/_static/entertainments/entertainments-4.png',
    alt: 'Мероприятия',
  },
  {
    id: '5',
    image: '/_static/entertainments/entertainments-5.png',
    alt: 'Мероприятия',
  },
  {
    id: '6',
    image: '/_static/entertainments/entertainments-6.png',
    alt: 'Мероприятия',
  },
  {
    id: '7',
    image: '/_static/entertainments/entertainments-7.png',
    alt: 'Мероприятия',
  },
  {
    id: '8',
    image: '/_static/entertainments/entertainments-8.png',
    alt: 'Мероприятия',
  },
  {
    id: '9',
    image: '/_static/entertainments/entertainments-9.png',
    alt: 'Мероприятия',
  },
  {
    id: '10',
    image: '/_static/entertainments/entertainments-10.png',
    alt: 'Мероприятия',
  }
];
