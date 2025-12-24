'use client';

import { ReviewCard } from '@entities/reviews/ui/ReviewCard';
import clsx from 'clsx';
import styles from './ReviewsSection.module.scss';
import { REVIEWS_DATA } from '@entities/reviews/model';
import type { ReviewCardProps } from '@entities/reviews/model';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Button } from '@shared/ui/button/Button';

export function ReviewsSection() {
  return (
    <section className={styles['reviews']}>
      <div className={clsx('container', styles['reviews-container'])}>
        <h2 className={styles['reviews__title']}>Отзывы</h2>
        <Swiper
          slidesPerView={1.13}
          spaceBetween={8}
          breakpoints={{
            1100: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 2.2,
              spaceBetween: 20,
            },
          }}
        >
          {REVIEWS_DATA.map((review: ReviewCardProps) => (
            <SwiperSlide key={review.id}>
              <ReviewCard {...review} />
            </SwiperSlide>
          ))}
        </Swiper>

        <Button className={styles['reviews__button']} variant="tertiary" link={'/reviews'}>
          Смотреть все отзывы
        </Button>
      </div>
    </section>
  );
}
