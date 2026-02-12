import styles from './HeroSection.module.scss';
import { Slider } from '@shared/ui/slider';
import { Button } from '@shared/ui';
import { WINE_CELLAR_IMAGES_DATA } from '../model';

export function HeroSection() {
  return (
    <section className={styles['wine-cellar']}>
      <div className="container">
        <h1 className={`title ${styles['wine-cellar__title']}`}>Винный погреб</h1>
        <div className={styles['wine-cellar__content']}>
          <div className={styles['wine-cellar__info']}>
            <p>Ценителям благородного аристократизма непременно стоит посетить винный погреб парк-отеля «Васильевский».</p>
            <p>Продегустировать изысканные сорта вин, сыров и сигар можно в атмосфере камерной, но не лишенной роскоши, зоне отдыха, рассчитанной на 20 человек. Здесь представлено порядка 150 сортов вин. Так что изучать винную карту можно обстоятельно и долго.</p>
            <p>А для того, чтобы процесс дегустации проходил максимально комфортно создатели парк-отеля позаботились об особой атмосфере. Ощущение самых настоящих европейских каникул не будет покидать гостей «Васильевского» благодаря поистине европейскому уровню сервиса и инсталляциям, изображающим достопримечательности Праги.</p>
          </div>
          <div className={styles['wine-cellar__gallery']}>
            <Slider images={WINE_CELLAR_IMAGES_DATA} />
            <Button variant='primary' link='#fos2' className={styles['wine-cellar__button']}>Забронировать мероприятие</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
