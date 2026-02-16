import styles from './HeroSection.module.scss';
import { Slider } from '@shared/ui/slider';
import { RESTAURANT_IMAGES_DATA } from '../model';
import { Button } from '@shared/ui';

export function HeroSection() {
  return (
    <section className={styles.restaurant}>
      <div className="container">
        <h1 className={`title ${styles['restaurant__title']}`}>Ресторан</h1>
        <div className={styles.content}>
          <div className={styles.info}>
            <h3>Философия ресторана</h3>
            <p>В меню ресторана можно найти изысканные блюда европейской и русской кухни. Средний чек на обед/ужин в ресторане составляет <span>1600 рублей с человека.</span></p>
            <p>Превосходная барная карта включила в себя вина лучших сортов со всех уголков планеты. Гости парк-отеля наслаждаются трапезой, любуясь роскошными пейзажами, открывающимися из панорамных окон.</p>
            <p>На огромной телевизионной панели можно не только смотреть спортивные матчи и чемпионаты, но и, к примеру, демонстрировать слайд-шоу с фотографиями виновников торжества во время банкетов.</p>
            <p>Самое современное звуковое и светомузыкальное оборудование, которым оснащен банкетный комплекс, позволяет проводить здесь любые зажигательные торжества: от банкетов и свадеб до корпоративных мероприятий.</p>
          </div>
          <div className={styles.gallery}>
            <Slider images={RESTAURANT_IMAGES_DATA} />
            <Button variant='primary' link='#fos2' className={styles.gallery__button}>Забронировать ресторан</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
