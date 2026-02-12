import styles from './HeroSection.module.scss';
import { Slider } from '@shared/ui/slider';
import { Button } from '@shared/ui';
import { BANQUET_IMAGES_DATA } from '../model/types';

export function HeroSection() {
  return (
    <section className={styles.banquet}>
      <div className="container">
        <h1 className={`title ${styles['banquet__title']}`}>Банкеты</h1>
        <div className={styles['banquet__content']}>
          <div className={styles['banquet__info']}>
            <h3>Философия ресторана</h3>
            <p>Загородный банкетный комплекс – отличное место для проведения торжества.</p>
            <p> В основном зале ресторана могут комфортно расположиться до 150 человек. В нашем банкетном меню Вы найдете огромный выбор блюд и напитков. Мы готовы к проведению мероприятий любого уровня – корпоративы, юбилеи, фуршеты и др.</p>
            <p>Конечно, наиболее популярны свадебные банкеты. Заказав свадьбу, в нашем загородном банкетном комплексе, вы получаете свадебный пакет услуг в подарок! Такая свадьба будет необычной и запоминающейся.</p>
          </div>
          <div className={styles['banquet__gallery']}>
            <Slider images={BANQUET_IMAGES_DATA} />
            <Button variant='primary' link='#fos2' className={styles['banquet__button']}>Забронировать мероприятие</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
