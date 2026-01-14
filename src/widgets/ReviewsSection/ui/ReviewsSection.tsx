import clsx from 'clsx';
import styles from './ReviewsSection.module.scss';
import { ReviewCardSlider } from '../../../entities/reviews/ui/ReviewCardSlider/ReviewCardSlider';

import Button from '@shared/ui/button/Button';

export function ReviewsSection() {
  return (
    <section className={styles['reviews']}>
      <div className={clsx('container', styles['reviews-container'])}>
        <h2 className={styles['reviews__title']}>Отзывы</h2>
        <ReviewCardSlider />
        <Button className={styles['reviews__button']} variant="tertiary" link={'/reviews'}>
          Смотреть все отзывы
        </Button>
      </div>
    </section>
  );
}
