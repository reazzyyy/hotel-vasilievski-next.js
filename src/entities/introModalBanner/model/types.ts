export type IntroModalBannerProps = {
  id: string;
  images: string;
  title: string;
  date: { icon: string; text: string };
  subTitle: string;
  advantages: { icon: string; text: string }[];
  price: string;
  subText: string;
};

export type IntroModalBannerSliderProps = {
  cards: IntroModalBannerProps[];
};

export const INTRO_MODAL_BANNER_SM: IntroModalBannerProps[] = [
  {
    id: '1',
    images: '/_static/hero-bg.png',
    title: 'Золотая осень в парк-отеле Васильевский',
    date: { icon: '/_static/modal-backup/calendar-days.svg', text: '01 - 24.10.25' },
    subTitle: '2 суток проживания по системе «Все включено»',
    advantages: [
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Тренажёрный зал' },
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Питание — завтрак «шведский стол», обед и ужин комплексные' },
      {
        icon: '/_static/modal-backup/vasilievskiy.svg',
        text: 'Безлимитное посещение аква-зоны (бассейн 200 кв.м, термальная зона - русско-финская, инфракрасная сауна, хамам)',
      },
    ],
    price: 'от 17 000₽ /2 сут на двоих',
    subText: 'Проживание детей до 12 лет на доп. местах в будние дни предоставляется бесплатно',
  },
  {
    id: '2',
    images: '/_static/modal-backup/modal-backup-image-1.png',
    title: 'Текст не готов',
    date: { icon: '/_static/modal-backup/calendar-days.svg', text: '01 - 24.10.25' },
    subTitle: '2 суток проживания по системе «Все включено»',

    advantages: [
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Тренажёрный зал' },
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Питание — завтрак «шведский стол», обед и ужин комплексные' },
      {
        icon: '/_static/modal-backup/vasilievskiy.svg',
        text: 'Безлимитное посещение аква-зоны (бассейн 200 кв.м, термальная зона - русско-финская, инфракрасная сауна, хамам)',
      },
    ],
    price: 'от 17 000₽ /2 сут на двоих',
    subText: 'Проживание детей до 12 лет на доп. местах в будние дни предоставляется бесплатно',
  },
  {
    id: '3',
    images: '/_static/modal-backup/modal-backup-image-1.png',
    title: 'Текст не готов',
    date: { icon: '/_static/modal-backup/calendar-days.svg', text: '01 - 24.10.25' },
    subTitle: '2 суток проживания по системе «Все включено»',

    advantages: [
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Тренажёрный зал' },
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Питание — завтрак «шведский стол», обед и ужин комплексные' },
      {
        icon: '/_static/modal-backup/vasilievskiy.svg',
        text: 'Безлимитное посещение аква-зоны (бассейн 200 кв.м, термальная зона - русско-финская, инфракрасная сауна, хамам)',
      },
    ],
    price: 'от 17 000₽ /2 сут на двоих',
    subText: 'Проживание детей до 12 лет на доп. местах в будние дни предоставляется бесплатно',
  },
  {
    id: '4',
    images: '/_static/modal-backup/modal-backup-image-1.png',
    title: 'Текст не готов',
    date: { icon: '/_static/modal-backup/calendar-days.svg', text: '01 - 24.10.25' },
    subTitle: '2 суток проживания по системе «Все включено»',

    advantages: [
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Тренажёрный зал' },
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Питание — завтрак «шведский стол», обед и ужин комплексные' },
      {
        icon: '/_static/modal-backup/vasilievskiy.svg',
        text: 'Безлимитное посещение аква-зоны (бассейн 200 кв.м, термальная зона - русско-финская, инфракрасная сауна, хамам)',
      },
    ],
    price: 'от 17 000₽ /2 сут на двоих',
    subText: 'Проживание детей до 12 лет на доп. местах в будние дни предоставляется бесплатно',
  },
  {
    id: '5',
    images: '/_static/modal-backup/modal-backup-image-1.png',
    title: 'Текст не готов',
    date: { icon: '/_static/modal-backup/calendar-days.svg', text: '01 - 24.10.25' },
    subTitle: '2 суток проживания по системе «Все включено»',

    advantages: [
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Тренажёрный зал' },
      { icon: '/_static/modal-backup/vasilievskiy.svg', text: 'Питание — завтрак «шведский стол», обед и ужин комплексные' },
      {
        icon: '/_static/modal-backup/vasilievskiy.svg',
        text: 'Безлимитное посещение аква-зоны (бассейн 200 кв.м, термальная зона - русско-финская, инфракрасная сауна, хамам)',
      },
    ],
    price: 'от 17 000₽ /2 сут на двоих',
    subText: 'Проживание детей до 12 лет на доп. местах в будние дни предоставляется бесплатно',
  },
];

