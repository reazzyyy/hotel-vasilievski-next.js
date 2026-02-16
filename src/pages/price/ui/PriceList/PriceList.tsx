import styles from './PriceList.module.scss';
import { Accordion, TableSchema } from '@shared/ui';
import { PRICE_FAQ_DATA } from '../../model/types';
import { Table } from '@shared/ui';
import { parseTableFromHtml } from '@shared/ui/table/helper';
import { type PriceList } from '@shared/api/bitrix/price';

export function PriceList({ items }: { items: PriceList; }) {
  console.log(items);
  const DATA = items.map(item => ({ ...item, table: parseTableFromHtml(item.table) }));
  return (
    <section className={styles.price}>
      <div className="container">
        <h1 className={`title ${styles['price__title']}`}>Прайс-лист</h1>
        <div className={styles['price__wrapper']}>
          {DATA.map((item, index) => (

            < Accordion key={index} {...item} variant='price-list' >
              {item.table && <Table {...item.table} />}
            </Accordion>
          ))}
        </div>

      </div>
    </section >
  );
}
