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
      { icon: '/_static/by-time/store.svg', title: '5 площадок' },
      { icon: '/_static/by-time/users.svg', title: 'до 250 гостей' },
    ],
    description:
      'Банкетные предложения с индивидуальным подходом, изысканным меню и идеальной организацией торжества в современном пространстве с панорамными видами. Возможность организации от камерного мероприятия в "Витражном" зале ресторана, до масштабного торжества в основном зале ресторана или летней веранде.',
    images: ['/_static/by-time/wending-first.webp', '/_static/by-time/wending-second.webp'],
    buttonsText: 'Забронировать свадьбу',
    links: [{ text: 'Забронировать свадьбу', link: '#fos2', variant: 'primary' }, { text: 'Подробнее о свадьбах', link: 'complex/weddings', variant: 'secondary' }],
  },
  {
    id: '2',
    category: [{ icon: '/_static/by-time/handshake.svg', title: 'Корпоративный отдых' }],
    characteristics: [
      { icon: '/_static/by-time/trees.svg', title: 'Лесная зона' },
      { icon: '/_static/by-time/users.svg', title: '200 гостей' },
    ],
    description:
      'Парк-Отель "Васильевский" идеально подходит для бизнес-мероприятий и корпоративных праздников, предлагая современные конференц-залы от 100 до 200 человек и уникальные возможности для проведения тимбилдингов на огромной территории.',
    images: ['/_static/by-time/corporate-first.webp', '/_static/by-time/corporate-second.webp'],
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
      'Всесезонный бассейн 200 м2 с термальной зоной (русско-финская, инфракрасная сауны и хамам) для всех проживающих гостей предоставляется безлимитное посещение. А также широкий выбор расслабляющих и косметических процедур для полноценного отдыха и расслабления.',
    images: ['/_static/by-time/spa-first.webp', '/_static/by-time/spa-second.webp', '/_static/by-time/spa-thirty.webp'],
    buttonsText: 'Забронировать спа',
    links: [{ text: 'Забронировать спа', link: '#fos2', variant: 'primary' }, { text: 'Подробнее о спа', link: '/spa', variant: 'secondary' }],
  },
];

