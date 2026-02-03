import Image from 'next/image';

import type { ReviewCardProps } from '@entities/reviews/model';

import styles from './ReviewCard.module.scss';
import clsx from 'clsx';

export function ReviewCard({
  images = [],
  title = '',
  description = '',
  rating = 0,
  date = '',
  author = '',
  authorImage = '',
  link = '#',
}: ReviewCardProps) {
  return (
    <div className={styles['review-card']}>
      <div className={styles['review-card__images']}>
        {images?.map((image: string, index) => {
          if (index === 3) {
            return (
              <div className={styles['review-card__image-container']} key={`${image}-${index}`}>
                <Image
                  src={'https://main.hotel-vasilevsky.ru' + image}
                  alt={title}
                  width={80}
                  height={80}
                  className={clsx(styles['review-card__image'], styles['review-card__image_last'])}
                />
                <span className={styles['review-card__image-count']}>+{images.length - 3} фото в отзыве</span>
              </div>
            );
          }
          if (index > 3) {
            return null;
          }
          return (
            <div className={styles['review-card__image-container']} key={`${image}-${index}`}>
              <Image
                key={image}
                src={'https://main.hotel-vasilevsky.ru' + image}
                alt={title}
                width={80}
                height={80}
                className={styles['review-card__image']}
              />
            </div>
          );
        })}
      </div>
      <h3 className={styles['review-card__title']}>{title}</h3>
      <div className={styles['review-card__rating-container']}>
        <div className={styles['review-card__rating']}>
          <span className={styles['review-card__rating-value']}>{rating}</span>
          <Image src={'/_static/star.svg'} alt={title} width={13} height={13} className={styles['review-card__rating-icon']} />
        </div>
        <p className={styles['review-card__date']}>{date}</p>
      </div>

      <p className={styles['review-card__description']}>{description}</p>

      <div className={styles['review-card__link-container']}>
        <div className={styles['review-card__author-container']}>
          <Image
            src={authorImage ? 'https://main.hotel-vasilevsky.ru' + authorImage : '/_static/avatar.svg'}
            alt={author}
            width={44}
            height={44}
            className={styles['review-card__author-image']}
          />
          <p className={styles['review-card__author']}>{author}</p>
        </div>
        <a href={link} className={styles['review-card__link']}>
          <Image
            src={'/_static/yandex.svg'}
            alt={'Логотип Яндекса'}
            width={24}
            height={24}
            className={styles['review-card__link-icon']}
          />
          Читать в источнике
          <Image
            src={'/_static/arrow-right.svg'}
            alt={'Стрелка перехода'}
            width={24}
            height={24}
            className={styles['review-card__link-icon']}
          />
        </a>
      </div>
    </div>
  );
}
