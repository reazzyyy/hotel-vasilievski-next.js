import clsx from 'clsx';
import { Widget } from './Widget/';
import styles from './StartWidgetSection.module.scss';

export function StartWidgetSection() {
  return (
    <section className={clsx(styles.widget)}>
      <div className="container">
        <div id="start-widget" className={styles.widget__item} />
        <Widget />
      </div>
    </section>
  );
}
