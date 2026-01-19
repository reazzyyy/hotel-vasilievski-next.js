import { PromotionSlider } from '@entities/promotion/ul/PromotionSlider/PromotionSlider';
import { PROMOTION_CARD_SM } from '@entities/promotion/model';
import styles from './Promotion.module.scss';
import { Button } from '@shared/ui';
import { getBitrixPromotions } from '@shared/api/bitrix/promotion';

export async function PromotionSection() {
  const PROMOTION_CARDS = await getBitrixPromotions();

  return (
    <section className={styles.promotion}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Акции</h2>
        </div>
        <PromotionSlider cards={PROMOTION_CARDS} />
        <Button className={`${styles.button} ${styles['promotion-sale-btn']}`} variant="primary">
          Смотреть все акции
        </Button>
      </div>
    </section>
  );
}
