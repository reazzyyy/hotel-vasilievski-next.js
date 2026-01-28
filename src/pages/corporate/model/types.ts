export type CorporateCard = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
};

export type CorporateGallery = {
  id: string;
  image: string;
  title: string;
};

export type CorporateCardsProps = {
  cards: CorporateCard[];
};

export type CorporateGalleryProps = {
  images: CorporateGallery[];
};

export const CORPORATE_CARDS_DATA: CorporateCard[] = [
  {
    id: '1',
    title: 'Расположение',
    subtitle: 'Загородный комплекс с большими возможностями территории, всего в 100 км от г. Самары',
    icon: '/_static/leisure/volleyball.svg',
  },
  {
    id: '2',
    title: 'Расположение',
    subtitle: 'Загородный комплекс с большими возможностями территории, всего в 100 км от г. Самары',
    icon: '/_static/leisure/volleyball.svg',
  },
  {
    id: '3',
    title: 'Расположение',
    subtitle: 'Загородный комплекс с большими возможностями территории, всего в 100 км от г. Самары',
    icon: '/_static/leisure/volleyball.svg',
  },
  {
    id: '4',
    title: 'Расположение',
    subtitle: 'Загородный комплекс с большими возможностями территории, всего в 100 км от г. Самары',
    icon: '/_static/leisure/volleyball.svg',
  },
];

export const CORPORATE_GALLERY_DATA: CorporateGallery[] = [
  {
    id: '1',
    title: 'Скидка 15% на проживание',
    image: '/_static/room.png',
  },
  {
    id: '2',
    title: 'Номер для организаторов в подарок',
    image: '/_static/room.png',
  },
  {
    id: '3',
    title: 'Банкетный зал в подарок',
    image: '/_static/room.png',
  },
  {
    id: '4',
    title: 'Аренда конференц-зала в подарок',
    image: '/_static/room.png',
  },
];
