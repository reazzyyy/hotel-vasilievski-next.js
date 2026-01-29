import type { ReactNode, HTMLAttributes } from 'react';
import type { AccordionItem } from '@shared/api/bitrix/faq';

export type AccordionItemProps = AccordionItem & HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  variant?: 'default' | 'price-list';
};

export const PRICE_FAQ_DATA: AccordionItemProps[] = [
  {
    itemId: 1,
    title: 'Парк-отель «Васильевский» - дополнительные услуги',
    pdf: '/_static/test.pdf'
  },
  {
    itemId: 2,
    title: 'Vasilevsky Hotel&Spa',
    pdf: '/_static/test.pdf'
  },
  {
    itemId: 3,
    title: '«ТАЙСКИЙ РАЙ» восстанавливающие программы по телу',
    pdf: '/_static/test.pdf'
  },
  {
    itemId: 4,
    title: '«ТЕПЛО АЛТАЯ» согревающие программы',
    text: 'Массаж спины по согревающему крему с пантогематогеном',
    pdf: '/_static/test.pdf'
  },
];
