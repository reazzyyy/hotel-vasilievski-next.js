import styles from './Table.module.scss';
import type { TableProps } from './model';


export async function Table(props: TableProps) {
  const { columns, data } = props;

  return (
    <>
      <div className={styles.table}>
        <h3>Дополнительные услуги</h3>

        <table className={styles['table__content']}>
          <thead>
            <tr>
              {columns.map(column => (
                <th key={column.key}>{column.title}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map(service =>
              service.options.map((option, index) => (
                <tr key={option.id}>
                  {index === 0 ? (
                    <td rowSpan={service.options.length}>
                      {service.title}
                    </td>
                  ) : null}

                  <td>{option.label}</td>
                  <td>{option.price}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className={styles['table-mobile']}>
      <h3>Дополнительные услуги</h3>
    
      {data.map(card => (
        <div key={card.id} className={styles['table-mobile__card']}>
          <h4>{card.title}</h4>
    
          {card.options.map(option => (
            <div key={option.id} className={styles['table-mobile__row']}>
              <p className={styles['table-mobile__price']}>
                {option.price} ₽
              </p>
              <p className={styles['table-mobile__label']}>
                {option.label}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>

    </>
  );
}
