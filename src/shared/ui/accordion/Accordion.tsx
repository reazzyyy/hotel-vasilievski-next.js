import Button from '../button';
import styles from './Accordion.module.scss';
import type { AccordionItemProps } from './model';
import clsx from 'clsx';

export function Accordion(props: AccordionItemProps) {
  const { variant } = props;
  return (
    <div
      className={`${styles.accordion} ${variant ? styles[`accordion--${variant}`] : ''}`}>
      <div className={styles['accordion__item']}>
        <label className={styles['accordion__header']}>
          <input type="checkbox" className={styles['accordion__input']} aria-hidden="false" />
          <span className={styles['accordion__title']}>{props.title}{props.text && <span>{props.text}</span>}</span>
          <div className={`${styles['accordion__mobile']} ${styles['accordion__wrapper']}`}>
            <div className={`${styles['accordion__content']}`}>{props.children}</div>
          </div>

          {variant === 'price-list' && props.pdf && (
            <Button
              variant="primary"
              className={clsx(styles.button, styles['button--price-list'])}
              link={process.env.NEXT_PUBLIC_SITE_BASE_URL + props.pdf}
              target="_blank"
              rel="noopener noreferrer"
            >
              Скачать прайс
            </Button>
          )}

          <span className={styles['accordion__icon']}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles['accordion__svg']}
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="2" fill="currentColor" className={styles['accordion__horizontal']} />
              <rect x="11" y="4" width="2" height="16" fill="currentColor" className={styles['accordion__vertical']} />
            </svg>
          </span>
        </label>

        <div className={`${styles['accordion__desktop']} ${styles['accordion__wrapper']}`}>
          <div className={styles['accordion__content']}>{props.children}</div>
        </div>
      </div>

    </div>
  );
}
