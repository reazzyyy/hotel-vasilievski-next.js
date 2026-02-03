import { PromotionSlider } from '@entities/promotion/ui/PromotionSlider';
import styles from './Promotion.module.scss';
import { Button } from '@shared/ui';
import { getPromotions } from '@shared/api/bitrix/promotion';

export async function PromotionSection() {
  const promotions = await getPromotions();

  return (
    <section className={styles.promotion}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Акции</h2>
        </div>
        <PromotionSlider cards={promotions} />
        <Button link="/promotion" className={`${styles.button} ${styles['promotion-sale-btn']}`} variant="primary">
          Смотреть все акции
        </Button>
      </div>
    </section>
  );
}
