import type { Promotion } from '@/shared/api/bitrix/promotion';
import type { ServiceCardProps } from '@/shared/ui/serviceCard/model';

/** Формат карточки акции с API (до маппинга в ServiceCardProps). */
export type PromotionCardProps = Promotion;

export type PromotionSliderRef = {
  slideNext: () => void;
  slidePrev: () => void;
};

/** Слайдер принимает уже замапленные карточки — единый формат ServiceCard. */
export interface PromotionSliderProps {
  cards: ServiceCardProps[];
}

// export const PROMOTION_CARD_SM: ServiceCard[] = [
//   {
//     id: '1',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '2',
//     allInclusive: { icon: '/_static/promotion/dot.svg', text: 'Все включено' },
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '3-6.08.2025' },
//     title: 'Дарим заезды',
//     images: '/_static/promotion/card-2.png',
//   },
//   {
//     id: '3',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '3-6.08.2025' },
//     title: '- 20% на проживание',
//     images: '/_static/promotion/card-3.png',
//   },
//   {
//     id: '4',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '05.2025' },
//     title: 'Уикенд в Васильевском',
//     images: '/_static/promotion/card-4.png',
//   },
//   {
//     id: '5',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '05.2025' },
//     title: 'Уикенд в Васильевском',
//     images: '/_static/promotion/card-4.png',
//   },
//   {
//     id: '6',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '05.2025' },
//     title: 'Уикенд в Васильевском',
//     images: '/_static/promotion/card-4.png',
//   },
//   {
//     id: '7',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '05.2025' },
//     title: 'Уикенд в Васильевском',
//     images: '/_static/promotion/card-4.png',
//   },
//   {
//     id: '8',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '05.2025' },
//     title: 'Уикенд в Васильевском',
//     images: '/_static/promotion/card-4.png',
//   },
// ];
// export const PROMOTION_CARD_ALL: PromotionCardProps[] = [
//   {
//     id: '1',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '2',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '3',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '4',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '5',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },

//   {
//     id: '6',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '7',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '8',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
//   {
//     id: '9',
//     dateNumber: { icon: '/_static/promotion/calendar-days.svg', text: '31.08-30.09.2025' },
//     title: 'Продлеваем лето!',
//     images: '/_static/promotion/card-1.png',
//   },
// ];
