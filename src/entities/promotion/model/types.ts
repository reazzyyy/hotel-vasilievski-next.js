export type PromotionCardProps = {
  id: string;
  allInclusive?: { icon: string; text: string };
  dateNumber: { icon: string; text: string };
  title: string;
  images: string;
};

export type PromotionSliderRef = {
  slideNext: () => void;
  slidePrev: () => void;
};

export interface PromotionSliderProps {
  cards: PromotionCardProps[];
}

export const PROMOTION_CARD_SM: PromotionCardProps[] = [
  {
    id: '1',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '2',
    allInclusive: { icon: '/promotion/dot.svg', text: 'Все включено' },
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '3-6.08.2025' },
    title: 'Дарим заезды',
    images: '/promotion/card-2.png',
  },
  {
    id: '3',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '3-6.08.2025' },
    title: '- 20% на проживание',
    images: '/promotion/card-3.png',
  },
  {
    id: '4',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '05.2025' },
    title: 'Уикенд в Васильевском',
    images: '/promotion/card-4.png',
  },
  {
    id: '5',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '05.2025' },
    title: 'Уикенд в Васильевском',
    images: '/promotion/card-4.png',
  },
  {
    id: '6',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '05.2025' },
    title: 'Уикенд в Васильевском',
    images: '/promotion/card-4.png',
  },
  {
    id: '7',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '05.2025' },
    title: 'Уикенд в Васильевском',
    images: '/promotion/card-4.png',
  },
  {
    id: '8',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '05.2025' },
    title: 'Уикенд в Васильевском',
    images: '/promotion/card-4.png',
  },
];
export const PROMOTION_CARD_ALL: PromotionCardProps[] = [
  {
    id: '1',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '2',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '3',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '4',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '5',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },

  {
    id: '6',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '7',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '8',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
  {
    id: '9',
    dateNumber: { icon: '/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
    title: 'Продлеваем лето!',
    images: '/promotion/card-1.png',
  },
];

