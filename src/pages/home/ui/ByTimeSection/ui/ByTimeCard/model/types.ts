export type ByTimeProps = {
  id: string;
  category: { icon: string; title: string; }[];
  characteristics: { icon: string; title: string; }[];
  description: string;
  images: string[];
  buttonsText: string;
  links: { text: string; link: string; variant: 'primary' | 'secondary'; }[];
};

export const BY_TIME_SM: ByTimeProps[] = [
  {
    id: '1',
    category: [{ icon: '/_static/by-time/diamond.svg', title: 'Свадьбы' }],
    characteristics: [
      { icon: '/_static/by-time/store.svg', title: '2 площадки' },
      { icon: '/_static/by-time/users.svg', title: '150 гостей' },
    ],
    description:
      'Готовые банкетные пакеты «под ключ» с индивидуальным подходом, изысканным меню и идеальной организацией торжества в современном пространстве с панорамными видами',
    images: ['/_static/by-time/wending-first.webp', '/_static/by-time/wending-second.webp'],
    buttonsText: 'Забронировать свадьбу',
    links: [{ text: 'Забронировать свадьбу', link: '#fos2', variant: 'primary' }, { text: 'Подробнее о свадьбах', link: '/wedding', variant: 'secondary' }],
  },
  {
    id: '2',
    category: [{ icon: '/_static/by-time/handshake.svg', title: 'Корпоративный отдых' }],
    characteristics: [
      { icon: '/_static/by-time/trees.svg', title: 'Лесная зона' },
      { icon: '/_static/by-time/users.svg', title: '100 гостей' },
    ],
    description:
      '«Васильевский» идеально подходит для бизнес-мероприятий и корпоративных праздников, предлагая современные конференц-залы на 100 человек и уникальные возможности для тимбилдинга в лесной зоне',
    images: ['/_static/by-time/corporat-first.webp', '/_static/by-time/corporat-second.webp'],
    buttonsText: 'Забронировать корпоратив',
    links: [{ text: 'Забронировать корпоратив', link: '#fos2', variant: 'primary' }, { text: 'Подробнее о корпоративном отдыхе', link: '/corporate', variant: 'secondary' }],
  },
  {
    id: '3',
    category: [{ icon: '/_static/by-time/sparkles.svg', title: 'Спа-центр' }],
    characteristics: [
      { icon: '/_static/by-time/maximize.svg', title: '200 м2' },
      { icon: '/_static/by-time/coins.svg', title: 'от 500₽' },
    ],
    description:
      'Банный комплекс с русской баней, сауной и хамамом, а также широкий выбор расслабляющих массажей и косметологических процедур для полноценного отдыха и восстановления',
    images: ['/_static/by-time/spa-first.webp', '/_static/by-time/spa-second.webp', '/_static/by-time/spa-thirty.webp'],
    buttonsText: 'Забронировать спа',
    links: [{ text: 'Забронировать спа', link: '#fos2', variant: 'primary' }, { text: 'Подробнее о спа', link: '/spa', variant: 'secondary' }],
  },
];

