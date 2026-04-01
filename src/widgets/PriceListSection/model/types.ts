export type RentPricePeriod = {
  title: string;     
  description: string;
};

export type RentPriceRow = {
  category: string;
  capacity?: string;
  prices: number[];
};

export type RentPriceChildPrice = {
  label: string;
  value: string | number;
};

export type RentPriceChildren = RentPriceChildPrice[];

export type RentPrice = {
  title: string;
  periods: RentPricePeriod[];
  rows: RentPriceRow[];
  children: RentPriceChildren;
};

export const RENT_PRICE: RentPrice = {
  title: 'Общий прайслист',
  periods: [
    { title: '15 июня - 31 июля', description: 'Тариф единый летний от 3х суток' },
    { title: '15 июня - 31 июля', description: 'Заезд менее 3х суток (в т.ч. Пт-Вс) Тариф 6' },
    { title: '1 - 31 августа', description: 'Вс по Чт и при бронировании от 3х суток Тариф 6' },
    { title: '1 - 31 августа', description: 'Вс по Чт и при бронировании от 3х суток Тариф 6' },
    { title: '1 сентября - 24 октября', description: 'Будни / выходные Тариф 6' },
  ],
  rows: [
    { category: 'I категория Стандарт', capacity: 'на 2-х', prices: [10000, 10000, 10000, 10000, 10000] },
    { category: 'I категория Стандарт', capacity: 'на 2-х', prices: [10000, 10000, 10000, 10000, 10000] },
    { category: 'I категория Стандарт', capacity: 'на 2-х', prices: [10000, 10000, 10000, 10000, 10000] },
    { category: 'I категория Стандарт', capacity: 'на 2-х', prices: [10000, 10000, 10000, 10000, 10000] },
    { category: 'I категория Стандарт', capacity: 'на 2-х', prices: [10000, 10000, 10000, 10000, 10000] },
  ],
  children: [
    { label: 'Бесплатно', value: 'До 5 лет' },
    { label: '6-11 лет', value: 1200 },
    { label: 'С 12 лет', value: 1800 },
  ],
};
