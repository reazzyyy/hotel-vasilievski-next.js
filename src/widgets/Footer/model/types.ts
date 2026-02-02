export type FooterLink = {
  id: string;
  text: string;
  href?: string;
  icon?: string;
  prevIcon?: string;
};

export type FooterSection = {
  id: string;
  title?: string | FooterLink[];
  text?: FooterLink[];
  href?: string;
};

export type FooterDataProps = {
  sections: FooterSection[];
};


export const FOOTER_DATA: FooterDataProps = {
  sections: [
    {
      id: '1',
      title: 'Об отеле',
      text: [ {
        id: '1',
        text: 'О нас',
        href: '/about',
      },
      {
        id: '2',
        text: 'Галерея',
        href: '/gallery',
      },
      {
        id: '3',
        text: 'Отзывы',
        href: '/reviews',
      },
      {
        id: '4',
        text: 'Ответы на вопросы',
        href: '/reviews',
      },
      ],
      href: '/about',
    },
    {
      id: '2',
      title: 'Ресторанный комплекс',
      text: [ {
        id: '1',
        text: 'О ресторане',
        href: '/restaurant',
      },
      {
        id: '2',
        text: 'Мероприятия',
        href: '/entertainments',
      },
      {
        id: '3',
        text: 'Свадьбы',
        href: '/weddings',
      },
      {
        id: '4',
        text: 'Меню',
        href: '/menu',
      },
      ],
      href: '/complex',
    },
    {
      id: '3',
      title: 'Номера',
      text: [ {
        id: '1',
        text: 'Сюит Вилла',
        href: '/catalog/rooms/villa',
      },
      {
        id: '2',
        text: 'Сюит',
        href: '/catalog/rooms',
      },
      {
        id: '3',
        text: 'Люкс',
        href: '/catalog/rooms/lyuks',
      },
      {
        id: '4',
        text: 'Комфорт',
        href: '/catalog/rooms/komfort',
      },
      {
        id: '5',
        text: 'Стандарт',
        href: '/catalog/rooms/standart',
      },
      {
        id: '6',
        text: 'ТК Стандарт',
        href: '/catalog/rooms/tk-standart',
      },
      {
        id: '7',
        text: 'ТК Стандарт (большая комната)',
        href: '/catalog/rooms/tk-standart-bolshaya-komnata',
      },
      {
        id: '8',
        text: 'ТК Джуниор Сюит двухкомнатный',
        href: '/catalog/rooms/tk-dzhunior-syuit-dvukhkomnatnyy',
      },
      {
        id: '9',
        text: 'ТК Джуниор Сюит однокомнатный',
        href: '/catalog/rooms/tk-dzhunior-syuit-odnokomnatnyy',
      },
      {
        id: '10',
        text: 'ТК Люкс',
        href: '/catalog/rooms/tk-lyuks',
      },
      {
        id: '11',
        text: 'I категория «Комфорт» для людей с ограниченными возможностями',
        href: '/catalog/rooms/i-kategoriya-komfort-dlya-lyudey-s-ogranichennymi-vozmozhnostyami',
      },
      ],
      href: '/rent',
    },
    {
      id: '4',
      title: 'Досуг',
      text: [ {
        id: '1',
        text: 'Варианты досуга',
        href: '/leisure',
      },
      {
        id: '2',
        text: 'Развлекательный комплекс',
        href: '/complex',
      },
      {
        id: '3',
        text: 'Картинг',
        href: '/leisure',
      },
      {
        id: '4',
        text: 'Сигвей',
        href: '/leisure',
      },
      {
        id: '5',
        text: 'Спортивные площадки',
        href: '/leisure',
      },
      {
        id: '6',
        text: 'Спортинвентарь',
        href: '/leisure',
      },
      {
        id: '7',
        text: 'Зоопарк',
        href: '/leisure',
      },
      {
        id: '8',
        text: 'Летний пляж',
        href: '/leisure',
      },
      ],
      href: '/leisure',
    },
    {
      id: '5',
      title: 'Спа-центр',
      text: [ {
        id: '1',
        text: 'О спа-центре',
        href: '/spa',
      },
      {
        id: '2',
        text: 'Бассейн аква зоны',
        href: '/spa',
      },
      {
        id: '3',
        text: 'SPA-центр',
        href: '/spa',
      },
      {
        id: '4',
        text: 'Термальная зона',
        href: '/spa',
      },
      {
        id: '5',
        text: 'Сауна',
        href: '/spa',
      },
      {
        id: '6',
        text: 'Тренажерный зал',
        href: '/spa',
      },
      {
        id: '7',
        text: 'СПА-программы',
        href: '/spa',
      },
      {
        id: '8',
        text: 'Солярий',
        href: '/spa',
      },
      ],
      href: '/spa',
    },
    {
      id: '6',
      title: 'Прайс-лист',
      text: [ {
        id: '1',
        text: 'Зимний отдых',
        href: '/price',
      },
      {
        id: '2',
        text: 'Летний отдых',
        href: '/price',
      },
      {
        id: '3',
        text: 'Vasilevsky Hotel&Spa',
        href: '/price',
      },
      {
        id: '4',
        text: 'Дополнительные услуги',
        href: '/price',
      },
      ],
      href: '/price',
    },
    {
      id: '7',
      title: 'Контакты',
      text: [
        {
          id: '1',
          text: 'Самарская обл., Безенчукский р-н, северо-западнее села Владимировка',
          icon: '/_static/location.svg',
        },
        {
          id: '2',
          text: '+7 (846) 922-67-37',
          href: 'tel:+78469226737',
          icon: '/_static/phone.svg',
        },
        {
          id: '3',
          text: 'info.vasilevsky@gmail.com',
          href: 'mailto:info.vasilevsky@gmail.com',
          icon: '/_static/mail.svg',
        },
        {
          id: '4',
          prevIcon: '/_static/arrow-right.svg',
          text: 'Перейти',
          href: 'https://vk.com/vasilevskyparkhotel',
          icon: '/_static/vk.svg',
        },
        {
          id: '5',
          prevIcon: '/_static/arrow-right.svg',
          text: 'Перейти',
          href: 'mailto:info.vasilevsky@gmail.com',
          icon: '/_static/tg.svg',
          },
      ],
      href: '/contacts',
    },
    {
      id: '8',
      title: [
        {
          id: '1',
          text: 'Корпоративы',
          href: '/corporate',
          icon: '/_static/arrow-right.svg',
        },
        {
          id: '2',
          text: 'Новости',
          href: '/news',
          icon: '/_static/arrow-right.svg',
        },
        {
          id: '3',
          text: 'Акции',
          href: '/promotions',
          icon: '/_static/arrow-right.svg',
        },
      ],
    },
  ],
};
