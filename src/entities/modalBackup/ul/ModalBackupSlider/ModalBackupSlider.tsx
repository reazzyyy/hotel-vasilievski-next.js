'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef, useState, useEffect } from 'react';

import styles from './ModalBackupSlider.module.scss';
import { ModalBackupSliderProps } from '@entities/modalBackup/model';
import { ModalBackupCard } from '../modalBackupCard/ModalBackupCard';
import { Pagination } from 'swiper/modules';
import { Button } from '@shared/ui';

export function ModalBackupSlider({ cards }: ModalBackupSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const paginationRef = useRef<HTMLDivElement>(null);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (swiper && paginationRef.current) {
      swiper.pagination.el = paginationRef.current;
      swiper.pagination.render();
      swiper.pagination.update();
    }
  }, [swiper]);

  return (
    <div className={styles.backupSlider}>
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
      <div className={styles.backupSlider__swiper}>
        <Swiper
          slidesPerView={1}
          modules={[Pagination]}
          pagination={{
            el: paginationRef.current,
            clickable: true,
          }}
          onSwiper={(swiperInstance) => {
            setSwiper(swiperInstance); // Исправлено: добавлен вызов функции
            swiperRef.current = swiperInstance;
            setIsBeginning(swiperInstance.isBeginning);
            setIsEnd(swiperInstance.isEnd);
          }}
          onSlideChange={(swiperInstance) => {
            setIsBeginning(swiperInstance.isBeginning);
            setIsEnd(swiperInstance.isEnd);
          }}
        >
          {cards.map((card) => (
            <SwiperSlide key={card.id}>
              <ModalBackupCard {...card} />
            </SwiperSlide>
          ))}
        </Swiper>
        <div ref={paginationRef} className={styles.backupSlider__pagination}></div>
      </div>
    </div>
  );
}
