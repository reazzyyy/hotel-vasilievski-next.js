'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef, useState, useLayoutEffect } from 'react';

import styles from './IntroModalBannerSlider.module.scss';
import { IntroModalBannerSliderProps } from '@entities/introModalBanner/model';
import { IntroModalBannerCard } from '../introModalBannerCard';
import { Pagination } from 'swiper/modules';
import { Button } from '@shared/ui';
import Image from 'next/image';

export function IntroModalBannerSlider({ cards, onHandleClose, isMobile }: IntroModalBannerSliderProps & { onHandleClose: () => void; isMobile?: boolean; }) {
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


  const Controls = () => {
    if (cards.length <= 1) return (isMobile && (
      <div className={styles.controls}>
        <Button variant="icon" className={styles['controls__button--close']} onClick={onHandleClose}>
          <Image src={'/_static/x-mark.svg'} alt="Закрыть" width={24} height={24} />
        </Button>
      </div>
    ));

    return (
      <div className={styles.controls}>
        <Button
          variant="icon"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Предыдущий слайд"
          disabled={isBeginning}
          className={styles['controls__button--prev']}
        >
          {'<'}
        </Button>
        {isMobile && (
          <Button variant="icon" className={styles['controls__button--close']} onClick={onHandleClose}>
            <Image src={'/_static/x-mark.svg'} alt="Закрыть" width={24} height={24} />
          </Button>
        )}
        <Button
          variant="icon"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Следующий слайд"
          disabled={isEnd}
          className={styles['controls__button--next']}
        >
          {'>'}
        </Button>
      </div>
    );
  };

  return (
    <>
      {!isMobile && <Controls />}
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
      {isMobile && <Controls />}

    </>
  );
}

