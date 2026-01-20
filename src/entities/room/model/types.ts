// Данные номера (приходят с сервера)
export type RoomCardData = {
  id: string;
  category: string;
  title: string;
  description: string;
  characteristics: { icon: string; title: string }[];
  images: string[];
  price: string;
};

// Props для компонента RoomCard (данные + UI флаги)
export type RoomCardProps = RoomCardData & {
  isTouchDevice?: boolean;
  isMobile?: boolean;
};

export const ROOM_CARDS_SM: RoomCardProps[] = [
  {
    id: '1',
    category: 'standart',
    title: 'Стандарт',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 10 000₽',
  },
  {
    id: '2',
    category: 'standart',
    title: 'Стандарт2',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '3',
    category: 'comfort',
    title: 'Стандарт3',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '4',
    category: 'comfort',
    title: 'Стандарт4',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
];
export const ROOM_CARDS_ALL: RoomCardProps[] = [
  {
    id: '1',
    category: 'standart',
    title: 'Стандарт',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '2',
    category: 'standart',
    title: 'Стандарт2',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '3',
    category: 'standart',
    title: 'Стандарт3',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '4',
    category: 'standart',
    title: 'Стандарт4',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '5',
    category: 'standart',
    title: 'Стандарт5',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },

  {
    id: '7',
    category: 'comfort',
    title: 'Стандарт7',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '8',
    category: 'comfort',
    title: 'Стандарт8',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '9',
    category: 'luxury',
    title: 'Стандарт9',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
  {
    id: '10',
    category: 'luxury',
    title: 'Стандарт10',
    description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
    characteristics: [
      { icon: '/_static/square.svg', title: '100 м²' },
      { icon: '/_static/persons.svg', title: '2 спальни' },
    ],
    images: ['/_static/room.png', '/_static/room1.png', '/_static/room2.png', '/_static/room1.png'],
    price: 'от 100₽',
  },
];

