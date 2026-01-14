'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './HeroSection.module.scss';
import Button from '@shared/ui/button/Button';
import { SLIDES } from '@pages/home/model';


export default function HeroSlider() {
  return(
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
      {SLIDES.map((slide, i) => (
          <SwiperSlide key={i} className={styles['hero__slide']}>
            <span className={styles['hero__sale']}>
              <span>{slide.emoji}</span>
              <span className={styles['hero__text']}>{slide.label}</span>
            </span>
            <h3 className={styles['hero__title']}>{slide.title}</h3>
            <p className={styles['hero__description']}>{slide.description}</p>
            <Button variant="tertiary" link={slide.link} className={styles['hero__button']}>
              Подробнее
            </Button>
          </SwiperSlide>
      ))}
    </Swiper>
  )
}
