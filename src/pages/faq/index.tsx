import styles from './page.module.scss';
import clsx from 'clsx';
import { Accordion } from '@shared/ui/accordion';
import { getFAQItems } from '@shared/api/bitrix/faq';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export default async function FaqPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Ответы на вопросы',
    href: '/faq',
  }];
  const FAQ_DATA = await getFAQItems();
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="faq-section">
        <h1>Ответы на вопросы</h1>
        <div className={clsx('container', styles.faq__container)}>
          {FAQ_DATA.map((item) => (
            <Accordion key={item.itemId} {...item}>
              <span>{item.answer}</span>
            </Accordion>
          ))}
        </div>
      </section>
    </>
  );
}
