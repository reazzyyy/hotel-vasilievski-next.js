import clsx from 'clsx';
import { CONDITIONS_SECTION } from '../model';
import styles from './ConditionsSections.module.scss';
import type { Conditions } from '@shared/api/bitrix/conditions';
import Image from 'next/image';

export const ConditionsSection = ({ conditions, important }: Conditions) => {

  return (
    <section className={styles.conditions}>
      <div className={clsx('container', styles['conditions__container'])}>
        <h2 className={styles['conditions__title']}>Условия проживания</h2>

        <div className={styles['conditions__content']}>
          <div className={clsx([styles['conditions__important'], styles.important])}>
            <h3 className={styles['important__title']}>
              {important.title}
            </h3>

            <div className={styles['important__list']}>
              {important.points.map((item, index) => (
                <div key={index} className={styles['important__item']}>
                  <Image className={styles['important__img']} src={item.img ?? ''} alt="" width={48} height={48} />
                  <span className={styles['important__description']}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles['conditions__list-wrapper']}>
            <ol className={styles['conditions__list']}>
              {conditions.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
