'use client';

import styles from './AboutHotelSection.module.scss';
import { Button } from '@shared/ui';
import { AboutHotelSlider } from '@entities/aboutHotel/ui/AboutHotelSlider/AboutHotelSlider';
import { ABOUT_HOTEL_SM } from '@entities/aboutHotel/ui/AboutHotelCard/type';

export function AboutHotelSection() {
  return (
    <section className={styles['about']}>
      <div className={`container ${styles['about-container']}`}>
        <h2 className={styles.title__mobile}>Об отеле</h2>
        <div className={styles['about-sliders']}>
          <AboutHotelSlider cards={ABOUT_HOTEL_SM} />
        </div>

        <div className={styles.wrapper}>
          <h2 className={styles.title__desktop}>Об отеле</h2>
          <span className={styles.description}>
            Парк-отель «Васильевский» — это элитный коттеджный комплекс для комфортного отдыха на природе в 100 км от
            Самары. Гости могут остановиться в бревенчатых коттеджах на огромной территории в 30 Га, насладиться
            рыбалкой на собственном озере или прогуляться до Волги, которая находится всего в 800 метрах. Здесь созданы
            все условия для активного отдыха, семейных праздников и проведения свадеб.
          </span>

          <div className={styles['about-info']}>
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
    </section>
  );
}
