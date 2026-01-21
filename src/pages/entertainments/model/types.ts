
export type HeroImage = {
  id: string;
  src: string;
  alt?: string;
};

export type HeroSectionData = {
  images: HeroImage[];
};

export const HERO_IMAGES: HeroSectionData = {
  images: [
    {
      id: '1',
      src: '/_static/entertainments/slide-1.png',
      alt: 'Ресторан',
    },
    {
      id: '2',
      src: '/_static/about-hotel/about-card-2.png',
      alt: 'Коттедж зимой',
    },
    {
      id: '3',
      src: '/_static/about-hotel/about-card-3.png',
      alt: 'Ресторан',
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
  ],
};
