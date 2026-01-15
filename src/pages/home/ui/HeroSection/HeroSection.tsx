'use client';

import Button from '@shared/ui/button/Button';
import Image from 'next/image';
import Script from 'next/script';

import styles from './HeroSection.module.scss';
import clsx from 'clsx';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import type { Tag } from '../../model';

console.log('🏨 HeroSection build version: 13.01.2026 19:00');

export function HeroSection({ tags }: { tags: Tag[] }) {
  return (
    <>
      <section className={styles.hero}>
        <div className={clsx(styles.container, 'container')}>
          <video
            src="/_static/hero-bg.mp4"
            autoPlay
            muted
            loop
            className={styles.video}
            poster="/_static/hero-bg.webp"
          />

          <div className={styles.rating}>
            <div className={styles['rating-title']}>
              <Image src="/_static/yandex-marker.svg" alt="Рейтинг" width={20} height={25} />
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
                {tags.map((tag: Tag, index: number) => (
                  <li className={styles.tag} key={index}>
                    <Image src={tag.icon} alt={tag.text} width={24} height={24} unoptimized={false} />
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

        {/* Код для добавления стартового виджета */}
        <div id="start-widget" className={styles['start-widget']}></div>
      </section>
      <Script
        src="https://pms.frontdesk24.ru/onlineWidget/startWidget.js"
        strategy="lazyOnload"
        onLoad={() => {
          if (typeof window !== 'undefined' && (window as any).FD24StartWidget) {
            // Формируем полный URL для страницы с результатами поиска
            const searchResultsUrl = `${window.location.origin}/booking`;

            (window as any).FD24StartWidget.createWidget(
              'start-widget',
              '772F0121-1678-4D12-8844-1AE6393E6F0C',
              undefined,
              searchResultsUrl, // URL страницы с результатами поиска
            );
          }
        }}
      />
    </>
  );
}
