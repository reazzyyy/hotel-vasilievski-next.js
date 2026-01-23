import { NewsSlider } from '@entities/news/ui/NewsSlider/NewsSlider';
import { NEWS_DATA_ALL } from '@entities/news/model';
import styles from './NewSection.module.scss';
import { Button } from '@shared/ui';
import { getNews } from '@shared/api/bitrix/news';

export async function NewsSection() {
  const NEWS_CARDS = await getNews();
  return (
    <section>
      <div className="container">
        <h2 className={styles.title}>Новости</h2>
        <NewsSlider cards={NEWS_CARDS} />
        <Button variant="primary" link="/news" className={styles.button}>
          Смотреть все новости
        </Button>
      </div>
    </section>
  );
}
