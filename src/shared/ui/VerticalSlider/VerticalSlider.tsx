'use client';
import styles from './VerticalSlider.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import Image from 'next/image';
import { SliderProps } from '../slider/model/types';
import { useRef, useState } from 'react';
import Button from '../button';
import { useIsMobile } from '@shared/lib';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';


export function VerticalSlider({ images, maxThumbnails = 4 }: SliderProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const mainSwiperRef = useRef<SwiperType | null>(null);

  const handlePrev = () => mainSwiperRef.current?.slidePrev();
  const handleNext = () => mainSwiperRef.current?.slideNext();

  const isMobile = useIsMobile(768);

  return (
    <div className={styles.slider}>
      {/* Основной слайдер */}
      <Swiper
        slidesPerView={1}
        modules={[FreeMode, Navigation, Thumbs]}
        loop={true}
        thumbs={{ swiper: thumbsSwiper }}
        className={styles.slider__main}
        onSwiper={(swiper) => (mainSwiperRef.current = swiper)}
      >
        {images.map((image) => (
          <SwiperSlide key={image.id}>
            <Image
              alt={image.alt ?? ''}
              src={image.src}
              width={868}
              height={isMobile ? 400 : 630}
              className={styles.slider__image}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Миниатюры справа */}
      <div className={styles.slider__thumbnails}>
        <Swiper
          slidesPerView={isMobile ? 3.4 : maxThumbnails}
          direction={isMobile ? 'horizontal' : 'vertical'}
          freeMode={true}
          watchSlidesProgress={true}
          onSwiper={setThumbsSwiper}
          spaceBetween={8}
          // loop={true}
          modules={[FreeMode, Thumbs]}
          className={styles.slider__thumbs}
        >
          {images.map((image) => (
            <SwiperSlide key={image.id} className={styles.slider__thumbSlide}>
              <Image
                alt={image.alt ?? ''}
                src={image.src}
                width={200}
                height={200}
                className={styles.slider__thumbnail}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={styles.slider__buttons}>
          <Button variant="secondary" onClick={handlePrev}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 15L12 9L6 15" stroke="#222222" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
          <Button variant="secondary" onClick={handleNext}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9L12 15L18 9" stroke="#222222" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
}
