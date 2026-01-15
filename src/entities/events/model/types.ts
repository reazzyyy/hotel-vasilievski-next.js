export type EventsCardProps = {
  id: string;
  images: string;
  date?: string;
  title?: string;
};

export type EventsSliderProps = {
  cards: EventsCardProps[];
};

export const EVENTS_DATA_SM: EventsCardProps[] = [
  {
    id: '1',
    date: '30 марта 2018',
    title: 'Масленица Party 2018',
    images: '/_static/events/events-1.png',
  },
  {
    id: '2',
    date: '20 февраля 2018',
    title: 'Mexico Party 2018',
    images: '/_static/events/events-2.png',
  },
  {
    id: '3',
    date: '12 января 2017',
    title: 'Цыганский новый год 2017',
    images: '/_static/events/events-3.png',
  },
  {
    id: '4',
    date: '3 января 2017',
    title: 'Русские гулянья 2017',
    images: '/_static/events/events-4.png',
  },
  {
    id: '5',
    date: '20 февраля 2018',
    title: 'Mexico Party 2018',
    images: '/_static/events/events-2.png',
  },
  {
    id: '6',
    date: '30 марта 2018',
    title: 'Масленица Party 2018',
    images: '/_static/events/events-1.png',
  },
];
