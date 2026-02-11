'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef, useState, useLayoutEffect } from 'react';

import styles from './IntroModalBannerSlider.module.scss';
import { IntroModalBannerSliderProps } from '@entities/introModalBanner/model';
import { IntroModalBannerCard } from '../introModalBannerCard';
import { Pagination } from 'swiper/modules';
import { Button } from '@shared/ui';

export function IntroModalBannerSlider({ cards, onHandleClose }: IntroModalBannerSliderProps & { onHandleClose: () => void; }) {
  const swiperRef = useRef<SwiperType | null>(null);
  const paginationRef = useRef<HTMLDivElement>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [isSwiperReady, setIsSwiperReady] = useState(false);

  useLayoutEffect(() => {
    if (isSwiperReady && swiperRef.current && paginationRef.current) {
      swiperRef.current.pagination.el = paginationRef.current;
      swiperRef.current.pagination.render();
      swiperRef.current.pagination.update();
    }
  }, [isSwiperReady]);

  return (
    <div className={styles['backup-slider']}>
      <div className={styles.controls}>
        <Button
          variant="icon"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Предыдущий слайд"
          disabled={isBeginning}
        >
          {'<'}
        </Button>
        <Button
          variant="icon"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Следующий слайд"
          disabled={isEnd}
        >
          {'>'}
        </Button>
      </div>
      <div className={styles['backup-slider__swiper']}>
        <Swiper
          autoHeight={false}
          slidesPerView={1}
          modules={[Pagination]}
          pagination={{
            el: paginationRef.current,
            clickable: true,
          }}
          onSwiper={(swiperInstance) => {
            swiperRef.current = swiperInstance;
            setIsBeginning(swiperInstance.isBeginning);
            setIsEnd(swiperInstance.isEnd);
            setIsSwiperReady(true);
          }}
          onSlideChange={(swiperInstance) => {
            setIsBeginning(swiperInstance.isBeginning);
            setIsEnd(swiperInstance.isEnd);
          }}
        >
          {cards.map((card) => (
            <SwiperSlide key={card.id}>
              <IntroModalBannerCard {...card} onHandleClose={onHandleClose} />
            </SwiperSlide>
          ))}
        </Swiper>
        <div ref={paginationRef} className={styles['backup-slider__pagination']}></div>
      </div>
    </div>
  );
}

