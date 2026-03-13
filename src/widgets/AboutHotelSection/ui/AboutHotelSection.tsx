import styles from './AboutHotelSection.module.scss';
import { Button } from '@shared/ui';
import { Slider } from '@/shared/ui/slider';
import { getHomePageAbout } from '@/shared/api/bitrix/homePageAbout';
import { Fragment } from 'react/jsx-runtime';


export async function AboutHotelSection() {
  const ABOUT_HOTEL = await getHomePageAbout();
  return (
    <section className={styles['about']}>
      <div className={`container ${styles['about-container']}`}>
        <h2 className={styles.title__mobile}>{ABOUT_HOTEL.title}</h2>
        <div className={styles['about-sliders']}>
          <Slider images={ABOUT_HOTEL.images} />
        </div>

        <div className={styles.wrapper}>
          <h2 className={styles.title__desktop}>{ABOUT_HOTEL.title}</h2>
          <span className={styles.description}>
            {ABOUT_HOTEL.description}
          </span>

          <div className={styles['about-info']}>
            {ABOUT_HOTEL.info.map((item, index) => (
              <Fragment key={item.title.value}>
                <div className={styles['about-info__item']} key={item.title.value}>
                  <span className={styles['about-info__number']}>{item.title.value}
                    {item.title.unit && <sup>{item.title.unit}</sup>}
                  </span>
                  <span className={styles['about-info__text']}>{item.description}</span>
                </div>
                {index < ABOUT_HOTEL.info.length - 1 && <hr></hr>}
              </Fragment>
            ))}
          </div>

          <Button link={'/company'} className={`${styles.button} ${styles['promotion-sale-btn']}`} variant="primary">
            Узнать больше о комплексе
          </Button>
        </div>
      </div>
    </section>
  );
}
