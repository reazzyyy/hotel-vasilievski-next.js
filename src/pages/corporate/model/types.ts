export type CorporateCard = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  href: string;
};

export type CorporateGalleryProps = {
  id: string;
  image: string;
  alt?: string;
};

export type CorporateOffer = {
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
};

export type CorporateCardsProps = {
  cards: CorporateCard[];
};

export type CorporateOfferProps = {
  images: CorporateOffer[];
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
    href: '/company'
  },
  {
    id: '2',
    title: 'Конференции',
    subtitle: 'Профессионально оборудованный конференц-зал на 100 человек для семинаров и конференций',
    icon: '/_static/mic-vocal.svg',
    href: '/restaurant'
  },
  {
    id: '3',
    title: 'Доп. услуги',
    subtitle: 'Безлимитная аквазона с термальными комплексами, а также разнообразные спортивные площадки и развлечения',
    icon: '/_static/circle-plus.svg',
    href: '/leisure'
  },
  {
    id: '4',
    title: 'Ресторан',
    subtitle: 'Завтраки «шведский стол», организация кофе-брейков, обедов и ужинов, а также банкетное меню',
    icon: '/_static/soup-2.svg',
    href: '/restaurant/restoran',
  },
];

export const CORPORATE_OFFER_DATA: CorporateOffer[] = [
  {
    id: '1',
    title: 'Скидка 15% на проживание',
    image: '/_static/corporate/corporate-1.png',
  },
  {
    id: '2',
    title: 'Номер для организаторов в подарок',
    image: '/_static/corporate/corporate-2.png',
  },
  {
    id: '3',
    title: 'Банкетный зал в подарок',
    image: '/_static/corporate/corporate-3.png',
  },
  {
    id: '4',
    title: 'Аренда конференц-зала в подарок',
    image: '/_static/corporate/corporate-4.webp',
  },
];

export const CORPORATE_IMAGES_DATA_ALL: CorporateGalleryProps[] = [
  {
    id: '1',
    image: '/_static/corporate/conferenz-1.png',
    alt: 'Зал',
  },
  {
    id: '2',
    image: '/_static/corporate/conferenz-2.png',
    alt: 'Зал',
  },
  {
    id: '3',
    image: '/_static/corporate/conferenz-3.png',
    alt: 'Зал',
  },
  {
    id: '4',
    image: '/_static/corporate/conferenz-4.png',
    alt: 'Зал',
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
