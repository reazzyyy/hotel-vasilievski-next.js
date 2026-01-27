import styles from './Table.module.scss';
import { TableProps } from './model';
import { cookies } from 'next/headers';

export async function Table({config}: TableProps) {
  const { columns, data } = config;
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';

  return (
    <>
      {isMobile ? (
        <>
        <div className={styles.table}>
          <div className={styles['table-header']}>
            {columns.map(column => (
              <div key={column.key} className={styles['table-header__title']}>
                {column.title}
              </div>
            ))}
          </div>

          <div className={styles['table-body']}>
            {data.map(data => (
              <div key={data.id}>
                <div>{data.title}</div>
                {data.options.map(option => (
                  <div key={option.id}>
                    <div>{option.label}</div>
                    <div>{option.price}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>
        </>
      ) : (
        <div className={styles.table__mobile}>
     
        </div>
      )}
    </>  
  );
};
