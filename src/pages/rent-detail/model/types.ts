import type { RentDetailData } from '@shared/api/bitrix/roomDetail/schema';

export const RENT_DETAIL_DATA: RentDetailData = {
  images: [
    {
      id: '1',
      src: '/_static/rent-1.png',
      alt: 'Фотография 1',
    },
    {
      id: '2',
      src: '/_static/rent-1.png',
      alt: 'Фотография 2',
    },
    {
      id: '3',
      src: '/_static/rent-1.png',
      alt: 'Фотография 3',
    },
    {
      id: '4',
      src: '/_static/rent-1.png',
      alt: 'Фотография 3',
    },
    {
      id: '5',
      src: '/_static/rent-1.png',
      alt: 'Фотография 3',
    },
    {
      id: '6',
      src: '/_static/rent-1.png',
    },
    {
      id: '7',
      src: '/_static/rent-1.png',
    },
  ],
  characteristics: [
    {
      icon: '/_static/icons/wind.svg',
      char_title: '24м²',
    },
    {
      icon: '/_static/icons/wind.svg',
      char_title: '1-3 человека',
    },
  ],
  title: 'Номер Сюит',
  description:
    'Номер выполнен в классическом стиле и идеально подходит для длительного проживания или особого случая. Вас ждет большая кровать King Size и все необходимое для комфорта.',
  services: [
    {
      id: '1',
      title: 'Кондиционер',
      icon: '/_static/icons/wind.svg',
    },
    {
      id: '2',
      title: 'душ',
      icon: '/_static/icons/wind.svg',
    },
    {
      id: '3',
      title: 'Кондиционер',
      icon: '/_static/icons/wind.svg',
    },
  ],
  prices: [
    {
      id: '1',
      title: 'Будни',
      price: '27 000₽',
    },
    {
      id: '2',
      title: 'Выходные',
      price: '35 000₽',
    },
  ],
  conditions: {
    important: {
      title: 'Важно',
      points: [
        {
          img: '/_static/icons/dog.svg',
          text: 'Проживание с животными запрещено',
        },
        {
          img: '/_static/icons/id-card.svg',
          text: 'При заезде регистрация по паспортам на каждого гостя, для детей — свидетельство о рождении',
        },
      ],
    },
    conditions: [
      'Цены указаны в рублях, за сутки.',
      'Бесплатно предоставляется завтрак «шведский стол», парковка, сейф, интернет Wi-Fi.',
      'Время заезда 14:00, расчетный час — 12:00.',
    ],
  },
};
