import { NewsSlider } from '@entities/news/ui/NewsSlider/NewsSlider';
import { NEWS_DATA_ALL } from '@entities/news/model';
import styles from './NewSection.module.scss';
import { Button } from '@shared/ui';

export function NewsSection() {
  return (
    <section>
      <div className="container">
        <h2 className={styles.title}>Новости</h2>
        <NewsSlider cards={NEWS_DATA_ALL} />
        <Button variant="primary" link="#" className={styles.button}>
          Смотреть все новости
        </Button>
      </div>
    </section>
  );
}
