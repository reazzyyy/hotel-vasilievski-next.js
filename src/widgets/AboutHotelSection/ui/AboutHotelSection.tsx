'use client';

import { useRef, useState, useLayoutEffect } from 'react';
import styles from './AboutHotelSection.module.scss';
import { Button } from '@shared/ui';
import { AboutHotelSliderRef } from '@entities/aboutHotel/ui/AboutHotelSlider/AboutHotelSlider';
import { AboutHotelSlider } from '@entities/aboutHotel/ui/AboutHotelSlider/AboutHotelSlider';
import { ABOUT_HOTEL_SM } from '@entities/aboutHotel/ui/AboutHotelCard/type';

export function AboutHotelSection() {
  const sliderRef = useRef<AboutHotelSliderRef>(null);

  const [isMobile, setIsMobile] = useState(false);

  useLayoutEffect(() => {
    if (window.innerWidth < 1500) {
      setIsMobile(true);
    }
  }, []);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handlePrev = () => {
    sliderRef.current?.slidePrev();
  };

  const handleNext = () => {
    sliderRef.current?.slideNext();
  };

  return (
    <section className={styles['about-hotel']}>
      <div className="container">
        <div className={styles['about-hotel--flex']}>
          {isMobile && <h2 className={styles.title}>Об отеле</h2>}
          <div className={styles['about-hotel-sliders']}>
            <AboutHotelSlider
              ref={sliderRef}
              cards={ABOUT_HOTEL_SM}
              onSlideEdgeChange={(begin, end) => {
                setIsBeginning(begin);
                setIsEnd(end);
              }}
            />
            <div className={styles.controls}>
              <button
                onClick={handlePrev}
                disabled={isBeginning}
                className={styles.button}
                aria-label="Предыдущий слайд"
              >
                ❮
              </button>
              <button onClick={handleNext} disabled={isEnd} className={styles.button} aria-label="Следующий слайд">
                ❯
              </button>
            </div>
          </div>

          <div className={styles.header}>
            {!isMobile && <h2 className={styles.title}>Об отеле</h2>}
            <span className={styles.description}>
              Парк-отель «Васильевский» — это элитный коттеджный комплекс для комфортного отдыха на природе в 100 км от
              Самары. Гости могут остановиться в бревенчатых коттеджах на огромной территории в 30 Га, насладиться
              рыбалкой на собственном озере или прогуляться до Волги, которая находится всего в 800 метрах. Здесь
              созданы все условия для активного отдыха, семейных праздников и проведения свадеб.
            </span>

            <div className={styles['about-hotel-info']}>
              <hr></hr>
              <div>
                <span className={styles.info}>270</span>
                <span className={styles.info_text}>Вместимость гостей</span>
              </div>
              <hr></hr>
              <div>
                <span className={styles.info}>
                  30 <small>га</small>
                </span>
                <span className={styles.info_text}>Площадь комплекса</span>
              </div>
              <hr></hr>
              <div>
                <span className={styles.info}>
                  800 <small>м</small>
                </span>
                <span className={styles.info_text}>Расстояние до Волги</span>
              </div>
              <hr></hr>
            </div>

            <Button link={`/about`} className={`${styles.button} ${styles['promotion-sale-btn']}`} variant="primary">
              Узнать больше о комплексе
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
