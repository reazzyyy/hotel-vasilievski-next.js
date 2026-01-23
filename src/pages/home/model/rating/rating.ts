export type Rating = {
  service: string;
  score: string;
  reviews: string;
  buttonLabel: string;
  link: string;     
  scoreLabel: string;
  reviewsLabel: string;
};

export const RATING: Rating = {
  service: 'Яндекс Карты',
  score: '5,0',
  reviews: '>3500',
  buttonLabel: 'Показать отзывы',
  link: '/reviews',
  scoreLabel: 'Рейтинг',
  reviewsLabel: 'Отзывов',
};
