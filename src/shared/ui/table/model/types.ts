import type { TableProps } from './schema';

export const additionalServices: TableProps = {
  header: 'Дополнительные услуги',
  columns: [
    { key: 'service', title: 'Услуга' },
    { key: 'details', title: 'Кол-во' },
    { key: 'price', title: 'Стоимость ₽' },
  ],
  data: [
    {
      id: 'carting',
      title: 'Картинг',
      options: [
        {
          id: 'child-10',
          label: 'Детский, 10 минут',
          price: 500,
        },
        {
          id: 'adult-10',
          label: 'Взрослый, 10 минут',
          price: 750,
        },
        {
          id: 'double-10',
          label: 'Двойной, 10 минут',
          price: 800,
        },
      ],
    },

    {
      id: 'velomobile',
      title: 'Прокат веломобиля',
      options: [
        {
          id: 'child-1h',
          label: 'Детский, 1 час',
          price: 300,
        },
        {
          id: 'adult-2-1h',
          label: 'Взрослый 2-х местный, 1 час',
          price: 400,
        },
        {
          id: 'adult-4-1h',
          label: 'Взрослый 4-х местный, 1 час',
          price: 500,
        },
      ],
    },

    {
      id: 'bike-winter',
      title: 'Прокат велосипеда (зимний)',
      options: [
        {
          id: 'adult-1h',
          label: 'Взрослый, 1 час',
          price: 400,
        },
      ],
    },
    
    {
      id: 'scooter',
      title: 'Прокат самоката',
      options: [
        {
          id: 'adult-1h-200',
          label: '1 час',
          price: 200,
        },
      ],
    },
  ]
};

export const PRICE_TABLE_DATA: TableProps = {
  columns: [
    { key: 'service', title: 'Услуга' },
    { key: 'details', title: 'Кол-во' },
    { key: 'price', title: 'Стоимость ₽' },
  ],
  data: [
    {
      id: 'carting',
      title: 'Картинг',
      options: [
        {
          id: 'child-10',
          label: 'Детский, 10 минут',
          price: 500,
        },
        {
          id: 'adult-10',
          label: 'Взрослый, 10 минут',
          price: 750,
        },
        {
          id: 'double-10',
          label: 'Двойной, 10 минут',
          price: 800,
        },
      ],
    },

    {
      id: 'velomobile',
      title: 'Прокат веломобиля',
      options: [
        {
          id: 'child-1h',
          label: 'Детский, 1 час',
          price: 300,
        },
        {
          id: 'adult-2-1h',
          label: 'Взрослый 2-х местный, 1 час',
          price: 400,
        },
        {
          id: 'adult-4-1h',
          label: 'Взрослый 4-х местный, 1 час',
          price: 500,
        },
      ],
    },

    {
      id: 'bike-winter',
      title: 'Прокат велосипеда (зимний)',
      options: [
        {
          id: 'adult-1h',
          label: 'Взрослый, 1 час',
          price: 400,
        },
      ],
    },
    
    {
      id: 'scooter',
      title: 'Прокат самоката',
      options: [
        {
          id: 'adult-1h-200',
          label: '1 час',
          price: 200,
        },
      ],
    },
  ]
};
