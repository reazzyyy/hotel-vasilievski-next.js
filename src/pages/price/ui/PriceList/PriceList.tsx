import styles from './PriceList.module.scss';
import { Accordion } from '@shared/ui';
import { PRICE_FAQ_DATA } from '../../model/types';
import { Table } from '@shared/ui';
import { PRICE_TABLE_DATA } from '@shared/ui/table';

export function PriceList() {
  const data = PRICE_FAQ_DATA;
  return (
    <section className={styles.price}>
      <div className="container">
        <h1 className={`title ${styles['price__title']}`}>Прайс-лист</h1>
        <div className={styles['price__wrapper']}>
        {data.map((item, index) => (
            <Accordion key={index} {...item} variant='price-list'>
              <Table {...PRICE_TABLE_DATA} />
            </Accordion>
          ))}
        </div>
        
      </div>
    </section>
  );
}
