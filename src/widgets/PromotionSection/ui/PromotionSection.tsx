'use client';

import { useRef } from 'react';
import { PromotionSlider } from '@entities/promotion/ul/PromotionSlider/PromotionSlider';
import type { PromotionSliderRef } from '@entities/promotion/model';
import { PROMOTION_CARD_SM } from '@entities/promotion/model';
import styles from './Promotion.module.scss';
import { Button } from '@shared/ui';

export function PromotionSection() {
  const sliderRef = useRef<PromotionSliderRef>(null);

  const handlePrev = () => {
    sliderRef.current?.slidePrev();
  };

  const handleNext = () => {
    sliderRef.current?.slideNext();
  };

  return (
    <section className={styles.promotion}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Акции</h2>
          <div className={styles.controls}>
            <button onClick={handlePrev} className={styles.button} aria-label="Предыдущий слайд">
              ←
            </button>
            <button onClick={handleNext} className={styles.button} aria-label="Следующий слайд">
              →
            </button>
          </div>
        </div>
        <PromotionSlider ref={sliderRef} cards={PROMOTION_CARD_SM} />
        <Button className={`${styles.button} ${styles['promotion-sale-btn']}`} variant="primary">
          Смотреть все акции
        </Button>
      </div>
    </section>
  );
}
