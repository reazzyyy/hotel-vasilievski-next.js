import { Widget } from './Widget';
import styles from './StartWidgetSection.module.scss';

export function StartWidgetSection() {
  return (
    <section className={styles['widget']}>
      <div className="container">
        <div id="start-widget" className={styles['widget__item']} />
        <Widget />
      </div>
    </section>
  );
}
