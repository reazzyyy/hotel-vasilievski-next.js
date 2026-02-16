import type { ReactNode, HTMLAttributes } from 'react';
import type { AccordionItem } from '@shared/api/bitrix/faq';

export type AccordionItemProps = AccordionItem & HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  variant?: 'price-list';
  table: string;
};


export const PRICE_FAQ_DATA: AccordionItemProps[] = [
  {
    itemId: 1,
    title: 'Парк-отель «Васильевский» - дополнительные услуги',
    pdf: '/_static/test.pdf',
    table: '&lt;table width=&quot;100%&quot; class=&quot;table table-bordered&quot;&gt;\r\n\t&lt;thead&gt;\r\n\t&lt;tr&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Услуга\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Кол-во\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Стоимость (руб.)\r\n\t\t&lt;/th&gt;\r\n\t&lt;/&lt;td&g'
  },
  {
    itemId: 2,
    title: 'Vasilevsky Hotel&Spa',
    pdf: '/_static/test.pdf',
    table: '&lt;table width=&quot;100%&quot; class=&quot;table table-bordered&quot;&gt;\r\n\t&lt;thead&gt;\r\n\t&lt;tr&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Услуга\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Кол-во\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Стоимость (руб.)\r\n\t\t&lt;/th&gt;\r\n\t&lt;/&lt;td&g'
  },
  {
    itemId: 3,
    title: '«ТАЙСКИЙ РАЙ» восстанавливающие программы по телу',
    pdf: '/_static/test.pdf',
    table: '&lt;table width=&quot;100%&quot; class=&quot;table table-bordered&quot;&gt;\r\n\t&lt;thead&gt;\r\n\t&lt;tr&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Услуга\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Кол-во\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Стоимость (руб.)\r\n\t\t&lt;/th&gt;\r\n\t&lt;/&lt;td&g'
  },
  {
    itemId: 4,
    title: '«ТЕПЛО АЛТАЯ» согревающие программы',
    text: 'Массаж спины по согревающему крему с пантогематогеном',
    pdf: '/_static/test.pdf',
    table: '&lt;table width=&quot;100%&quot; class=&quot;table table-bordered&quot;&gt;\r\n\t&lt;thead&gt;\r\n\t&lt;tr&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Услуга\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Кол-во\r\n\t\t&lt;/th&gt;\r\n\t\t&lt;th&gt;\r\n\t\t\t Стоимость (руб.)\r\n\t\t&lt;/th&gt;\r\n\t&lt;/&lt;td&g'
  },
];
