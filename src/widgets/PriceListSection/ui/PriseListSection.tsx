import { Accordion } from '@/shared/ui/accordion/Accordion';
import { RENT_PRICE, type RentPrice } from '../model';
import clsx from 'clsx';
import styles from './PriceListSection.module.scss';

export function PriceListSection() {
  const data: RentPrice = RENT_PRICE;

  return (
    <section className={styles['price-list']}>
      <div className="container">      
        <Accordion itemId={1} title={data.title} variant="price-list">
        <div className={styles['price-list__table-wrapper']}>
          <table className={styles['price-list__table']}>
            <thead className={styles['price-list__thead']}>
              <tr>
                <th className={styles['price-list__th_one']}>Категория номера</th>
                {data.periods.map((period, i) => (
                  <th key={i} className={styles['price-list__th']}>
                    <div className={styles['price-list__period-title']}>{period.title}</div>
                    <span className={styles['price-list__period-desc']}>{period.description}</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className={styles['price-list__tbody']}>
              {data.rows.map((row, i) => (
                <tr key={i} className={styles['price-list__row']}>
                  <td className={styles['price-list__cell']}>
                    <div className={styles['price-list__category']}>{row.category}</div>
                    {row.capacity && (
                      <div className={styles['price-list__capacity']}>{row.capacity}</div>
                    )}
                  </td>
                  {row.prices.map((price, idx) => (
                    <td key={idx} className={styles['price-list__cell']}>
                      {price.toLocaleString('ru-RU')} ₽
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles['price-list__children']}>
            {data.children.map((child, i) => (
              <div key={i} className={styles['price-list__child-row']}>
                <div className={styles['price-list__child-label']}>{child.label}</div>
                <div className={styles['price-list__child-value']}>
                  {typeof child.value === 'number'
                    ? child.value.toLocaleString('ru-RU') + ' ₽'
                    : child.value}
                </div>
              </div>
            ))}
          </div>
        </div>
        </Accordion>
      </div>
    </section>
  );
}
