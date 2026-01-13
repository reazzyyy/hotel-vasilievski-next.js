import styles from './Accordion.module.scss';
import type { AccordionItemProps } from './model';

export function Accordion(props: AccordionItemProps) {
  return (
    <div className={styles.accordion}>
      <div className={styles.item}>
        <label className={styles.header}>
          <input type="checkbox" className={styles.input} aria-hidden="false" />
          <span className={styles.title}>{props.title}</span>

          <div className={`${styles.content__mobile} ${styles.contentWrapper}`}>
            <div className={`${styles.content}`}>{props.children}</div>
          </div>

          <span className={styles.icon}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.iconSvg}
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="2" fill="currentColor" className={styles.horizontalLine} />
              <rect x="11" y="4" width="2" height="16" fill="currentColor" className={styles.verticalLine} />
            </svg>
          </span>
        </label>

        <div className={`${styles.content__desktop} ${styles.contentWrapper}`}>
          <div className={styles.content}>{props.children}</div>
        </div>
      </div>
    </div>
  );
}
