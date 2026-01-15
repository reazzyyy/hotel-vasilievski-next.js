import clsx from 'clsx';
import Widget from '../Widget/Widget';
import styles from './StartWidgetSection.module.scss';

export function StartWidgetSection() {
  return (
    <section className={clsx(styles.section, styles.section__widget)}>
      <div className="container">
        <div id="start-widget" className={styles.widget} />
        <Widget />
      </div>
    </section>
  );
}
