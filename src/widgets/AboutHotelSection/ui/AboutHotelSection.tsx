import styles from './AboutHotelSection.module.scss';
import { Button } from '@shared/ui';
import { ABOUT_HOTEL_SM } from '../model';
import { Slider } from '@/shared/ui/slider';

export function AboutHotelSection() {
  return (
    <section className={styles['about']}>
      <div className={`container ${styles['about-container']}`}>
        <h2 className={styles.title__mobile}>Об отеле</h2>
        <div className={styles['about-sliders']}>
          <Slider images={ABOUT_HOTEL_SM} />
        </div>

        <div className={styles.wrapper}>
          <h2 className={styles.title__desktop}>Об отеле</h2>
          <span className={styles.description}>
            Парк-Отель &quot;Васильевский&quot;- это загородный комплекс для комфортного отдыха на природе в 100 км от г. Самара. Гости могут остановиться в бревенчатых коттеджах или стильных номерах туристического корпуса, насладиться прогулками по огромной территории в 30 га или прогуляться до берега Волги в 800 м от въезда на территорию. Здесь созданы все условия для активного отдыха, семейного отдыха, корпоративных мероприятий и свадебных торжеств.
          </span>

          <div className={styles['about-info']}>
            <hr></hr>
            <div className={styles['about-info__item']}>
              <span className={styles['about-info__number']}>270</span>
              <span className={styles['about-info__text']}>Вместимость гостей</span>
            </div>
            <hr></hr>
            <div className={styles['about-info__item']}>
              <span className={styles['about-info__number']}>
                30 <sup>га</sup>
              </span>
              <span className={styles['about-info__text']}>Площадь комплекса</span>
            </div>
            <hr></hr>
            <div className={styles['about-info__item']}>
              <span className={styles['about-info__number']}>
                800 <sup>м</sup>
              </span>
              <span className={styles['about-info__text']}>Расстояние до Волги</span>
            </div>
            <hr></hr>
          </div>

          <Button link={'/company'} className={`${styles.button} ${styles['promotion-sale-btn']}`} variant="primary">
            Узнать больше о комплексе
          </Button>
        </div>
      </div>
    </section>
  );
}
