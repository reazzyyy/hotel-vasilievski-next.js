export type SpaProps = {
  id: string;
  images: string;
  title: string;
  alt?: string;
};

export type SpaPage = {
  id: string;
  title: string;
  description: string;
  card: SpaDetailCard[];
  subtext?: string;
};

export type SpaDetailCard = {
  time?: string;
  subtitle?: string;
};

export const SPA_IMAGES_DATA: SpaProps[] = [
  {
    id: '1',
    title: 'Продлеваем лето!',
    images: '/_static/complex/card-3.png',
  },
  {
    id: '2',
    title: 'Дарим заезды',
    images: '/_static/complex/card-2.png',
  },
  {
    id: '3',
    title: '- 20% на проживание',
    images: '/_static/complex/card-1.png',
  },
  {
    id: '4',
    title: 'Уикенд в Васильевском',
    images: '/_static/complex/card-3.png',
  },
  {
    id: '5',
    title: 'Уикенд в Васильевском',
    images: '/_static/complex/card-2.png',
  },
  {
    id: '6',
    title: 'Уикенд в Васильевском',
    images: '/_static/complex/card-1.png',
  },
  {
    id: '7',
    title: 'Уикенд в Васильевском',
    images: '/_static/complex/card-2.png',
  },
];

export const SPA_DETAIL_DATA: SpaPage[] = [
  {
    id: '1',
    title: 'Термальная зона',
    description: 'Термальная зона включает в себя финскую и инфракрасную сауны, а также турецкий хамам. Снять стресс и расслабиться помогут сеансы гидро- и аэромассажа, принятие ванн ПДМ, а также распаривание в кедровой бочке, благотворно влияющей на организм благодаря не только воздействию пара, но и целительной силе фитотерапии.',
    card: [
      {
        time: '16.00 - 22.00',
        subtitle: 'Термальная зона в будние дни',
      },
      {
        time: '09.00 - 22.00',
        subtitle: 'Термальная зона в выходные',
      },
    ],
    subtext: 'Администрация оставляет за собой право изменять часы работы. Информацию об изменениях можно узнать на стойке ресепшн',
  },
];
