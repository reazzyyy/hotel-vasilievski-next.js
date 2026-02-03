import clsx from 'clsx';
import styles from './ReviewsSection.module.scss';
import { ReviewCardSlider } from '../../../entities/reviews/ui/ReviewCardSlider/ReviewCardSlider';

import Button from '@shared/ui/button';
import { getReviews } from '@shared/api/bitrix/reviews';

export async function ReviewsSection() {
  const reviews = await getReviews();
  return (
    <section className={styles['reviews']}>
      <div className={clsx('container', styles['reviews-container'])}>
        <h2 className={styles['reviews__title']}>Отзывы</h2>
        <ReviewCardSlider cards={reviews} />
        <Button className={styles['reviews__button']} variant="tertiary" target={true} link={'https://yandex.ru/maps/org/park_otel_vasilyevskiy/1097053052/reviews/?ll=49.338631%2C53.127916&tab=reviews&z=14.62'}>
          Смотреть все отзывы
        </Button>
      </div>
    </section>
  );
}
