export type HeroImage = {
  id: number;
  src: string;
  alt?: string;
};

export type InfoItem = {
  id: number;
  image: string;
  alt?: string;
  text: string;
};

export type HeroSectionData = {
  title: string;
  contentTitle: string;
  text: string;
  info: InfoItem[];
  images: HeroImage[];
};

export const HERO_DATA: HeroSectionData = {
  title: 'Ресторанный комплекс',
  contentTitle: 'О комплексе',
  text: 'Парк-отель располагает большим загородным ресторанным комплексом, меню и интерьер которого способны восхитить даже самую искушенную публику. Причем «Васильевскому» удалось удовлетворить вкусы самой разной аудитории.',
  info: [
    {
      id: 1,
      image: '/_static/complex/users.svg',
      alt: 'Иконка персоны',
      text: 'Основной зал ресторана на 150 персон.',
    },
    {
      id: 2,
      image: '/_static/complex/wine.svg',
      alt: 'Иконка вина',
      text: 'Кому по душе атмосфера благородного аристократизма, по достоинству оценят зону отдыха винного погреба.',
    },
    {
      id: 3,
      image: '/_static/complex/music.svg',
      alt: 'Иконка нот',
      text: 'Современная мультимедийная система, совмещающая в себе все видео и проекционные возможности для проведения мероприятий любого уровня сложности (в том числе и проведение конференций, симпозиумов)',
    },
  ],
  images: [
    {
      id: 1,
      src: '/_static/complex/restaraunt-1.png',
      alt: 'Изображение ресторанного комплекса',
    },
    {
      id: 2,
      src: '/_static/complex/restaraunt-2.png',
      alt: 'Изображение ресторанного комплекса',
    },
  ],
};
