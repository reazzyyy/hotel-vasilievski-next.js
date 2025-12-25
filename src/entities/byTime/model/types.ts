export type ByTimeProps = {
  id: string;
  category: { icon: string; title: string }[];
  characteristics: { icon: string; title: string }[];
  description: string;
  images: string[];
  buttonsText: string;
};

export const BY_TIME_SM: ByTimeProps[] = [
  {
    id: '1',
    category: [{ icon: '/by-time/diamond.svg', title: 'Свадьбы' }],
    characteristics: [
      { icon: '/by-time/store.svg', title: '2 площадки' },
      { icon: '/by-time/users.svg', title: '150 гостей' },
    ],
    description:
      'Готовые банкетные пакеты «под ключ» с индивидуальным подходом, изысканным меню и идеальной организацией торжества в современном пространстве с панорамными видами',
    images: ['/by-time/wending-first.webp', '/by-time/wending-second.webp'],
    buttonsText: 'Забронировать свадьбу',
  },
  {
    id: '2',
    category: [{ icon: '/by-time/handshake.svg', title: 'Корпоративный отдых' }],
    characteristics: [
      { icon: '/by-time/trees.svg', title: 'Лесная зона' },
      { icon: '/by-time/users.svg', title: '100 гостей' },
    ],
    description:
      '«Васильевский» идеально подходит для бизнес-мероприятий и корпоративных праздников, предлагая современные конференц-залы на 100 человек и уникальные возможности для тимбилдинга в лесной зоне',
    images: ['/by-time/corporat-first.webp', '/by-time/corporat-second.webp'],
    buttonsText: 'Забронировать корпоратив',
  },
  {
    id: '3',
    category: [{ icon: '/by-time/sparkles.svg', title: 'Спа-центр' }],
    characteristics: [
      { icon: '/by-time/maximize.svg', title: '200 м2' },
      { icon: '/by-time/coins.svg', title: 'от 500₽' },
    ],
    description:
      'Банный комплекс с русской баней, сауной и хамамом, а также широкий выбор расслабляющих массажей и косметологических процедур для полноценного отдыха и восстановления',
    images: ['/by-time/spa-first.webp', '/by-time/spa-second.webp', '/by-time/spa-thirty.webp'],
    buttonsText: 'Забронировать спа',
  },
];

