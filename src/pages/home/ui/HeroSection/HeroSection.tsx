'use client';

import { Button } from '@shared/ui/button/Button';
import Image from 'next/image';

import styles from './HeroSection.module.scss';
import clsx from 'clsx';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

type Tag = {
  icon: string;
  text: string;
};

const tags: Tag[] = [
  {
    icon: '/bed.svg',
    text: 'Отель',
  },
  {
    icon: '/food.svg',
    text: 'Кафе',
  },
  {
    icon: '/kid.svg',
    text: 'Детям',
  },
  {
    icon: '/ball.svg',
    text: 'Спорт',
  },
  {
    icon: '/squirrel.svg',
    text: 'Зоопарк',
  },
  {
    icon: '/palm.svg',
    text: 'Летний пляж',
  },
];

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={clsx(styles.container, 'container')}>
        <video src="/hero-bg.mp4" autoPlay muted loop className={styles.video} poster="/hero-bg.webp" />

        <div className={styles.rating}>
          <div className={styles['rating-title']}>
            <Image src="/yandex-marker.svg" alt="Рейтинг" width={20} height={25} />
            <span className={styles['rating-title-text']}>Яндекс Карты</span>
          </div>
          <div className={styles['rating-wrapper']}>
            <div className={styles['rating-value']}>
              <h3 className={styles['rating-value-title']}>5,0</h3>
              <span className={styles['rating-value-text']}>Рейтинг</span>
            </div>
            <div className={styles['rating-value']}>
              <h3 className={styles['rating-value-title']}> &gt;3500</h3>
              <span className={styles['rating-value-text']}>Отзывов</span>
            </div>
          </div>

          <Button variant="transparent" link="/reviews" className={styles['rating-button']}>
            Показать отзывы
          </Button>
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>Отдых на природе на любой вкус</h1>

          <div className={styles.actions}>
            <ul className={styles.tags}>
              {tags.map((tag, index) => (
                <li className={styles.tag} key={index}>
                  <Image src={tag.icon} alt={tag.text} width={24} height={24} />
                  <span className={styles.tagText}>{tag.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.slider}>
          {/* <Image src="/hero-slider-bg.svg" alt="Акции" width={310} height={310} /> */}

          <Swiper
            className={styles['hero__slider']}
            effect={'fade'}
            loop={true}
            fadeEffect={{
              crossFade: true,
            }}
            modules={[EffectFade, Pagination, Autoplay]}
            pagination={{
              type: 'bullets',
              clickable: true,
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            slidesPerView={1}
          >
            <SwiperSlide className={styles['hero__slide']}>
              <span className={styles['hero__sale']}>🔥 Акция</span>
              <h3 className={styles['hero__title']}>Продлеваем лето</h3>
              <p className={styles['hero__description']}>«Всё включено» на 2-е суток от 17 000₽!</p>
              <Button variant="tertiary" link="/reviews" className={styles['hero__button']}>
                Подробнее
              </Button>
            </SwiperSlide>

            <SwiperSlide className={styles['hero__slide']}>
              <span className={styles['hero__sale']}>🔥 Акция</span>
              <h3 className={styles['hero__title']}>asd</h3>
              <p className={styles['hero__description']}>«Всё включено» на 2-е суток от 17 000₽!</p>
              <Button variant="tertiary" link="/reviews" className={styles['hero__button']}>
                Подробнее
              </Button>
            </SwiperSlide>

            <SwiperSlide className={styles['hero__slide']}>
              <span className={styles['hero__sale']}>🔥 Акция</span>
              <h3 className={styles['hero__title']}>zxczxca</h3>
              <p className={styles['hero__description']}>«Всё включено» на 2-е суток от 17 000₽!</p>
              <Button variant="tertiary" link="/reviews" className={styles['hero__button']}>
                Подробнее
              </Button>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}
