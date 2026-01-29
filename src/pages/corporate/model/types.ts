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

export type CorporateAbout = {
  id: string;
  title: string;
  description: string;
  text: string;
  list: CorporateAboutList[];
  image: string;
};

export type CorporateAboutList = {
  id: string;
  icon: string;
  text: string;
}

export type CorporateCardsProps = {
  cards: CorporateCard[];
};

export type CorporateGalleryProps = {
  images: CorporateGallery[];
};

export type CorporateAboutProps = {
  props: CorporateAbout[];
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

export const CORPORATE_ABOUT_DATA: CorporateAbout[] = [
  {
    id: '1',
    title: 'Об отеле',
    description: 'Инфраструктура парк-отеля позволяет проводить разные мероприятия для компаний. Вы с успехом можете организовать проведение семинаров, тренингов, в том числе с элементами командообразования, конференции, выставки, деловые встречи, спортивные соревнования, активные игры на свежем воздухе, а также отметить значимые важные события Вашей организации – праздники, юбилеи, дни рождения и другие значимые даты.',
    text: 'Возможность вырваться из привычного круга обязанностей и вместе с тем выстроить отношения с коллегами «по цеху» - это то, что подразумевает корпоративный праздник в Самарской области.',
    list: [
      {
        id: '1',
        icon: '/_static/leisure/house.svg',
        text: 'Номерной фонд - 87 номеров',
      },
      {
        id: '2',
        icon: '/_static/leisure/house.svg',
        text: 'Большая территория – 30 Га',
      },
      {
        id: '3',
        icon: '/_static/leisure/house.svg',
        text: 'Аква-зона с огромным бассейном с панорамными окнами 200 кв м и термальной зоной',
      },
      {
        id: '4',
        icon: '/_static/leisure/house.svg',
        text: 'Развлечения (спортивные площадки, боулинг, бильярд, картинг, прокат)',
      },
      {
        id: '5',
        icon: '/_static/leisure/house.svg',
        text: 'Ресторанный комплекс, банкетный зал',
      },
    ],
    image: '/_static/room.png'
  },
];
