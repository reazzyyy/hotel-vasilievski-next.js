import FD24Widget from './FD24Widget';
import Button from '@shared/ui/button/Button';
import Image from 'next/image';
import styles from './HeroSection.module.scss';
import clsx from 'clsx';

import { TAGS, Tag } from '../../model';
import HeroSlider from './HeroSlider';

console.log('🏨 HeroSection build version: 13.01.2026 19:00');

export function HeroSection() {
  return (
    <>
      <section className={styles.hero}>
        <div className={clsx(styles.container, 'container')}>
          <video
            src="/_static/hero-bg.mp4"
            autoPlay
            muted
            loop
            className={styles.video}
            poster="/_static/hero-bg.webp"
          />

          <div className={styles.rating}>
            <div className={styles['rating-title']}>
              <Image src="/yandex-marker.svg" alt="Рейтинг" width={20} height={25} />
              <span className={styles['rating-title-text']}>Яндекс Карты</span>
            </div>
            <div className={styles['rating-wrapper']}>
              <div className={styles['rating-value']}>
                <h3 className={styles['rating-value-title']}>5,0</h3>
                <span className={styles['rating-value-text']}>Рейтинг</span>
              </div>
              <div className={styles['rating-value']}>
                <h3 className={styles['rating-value-title']}> &gt;3500</h3>
                <span className={styles['rating-value-text']}>Отзывов</span>
              </div>
            </div>

            <Button variant="transparent" link="/reviews" className={styles['rating-button']}>
              Показать отзывы
            </Button>
          </div>

          <div className={styles.content}>
            <h1 className={styles.title}>Отдых на природе на любой вкус</h1>

            <div className={styles.actions}>
              <ul className={styles.tags}>
              {TAGS.map((tag: Tag, index) => (
                  <li className={styles.tag} key={index}>
                    <Image src={tag.icon} alt={tag.text} width={24} height={24} unoptimized={false} />
                    <span className={styles.tagText}>{tag.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className={styles.slider}>
          <HeroSlider />
          </div>
        </div>
        <div id="start-widget" className={styles['start-widget']}></div>
      </section>
      <FD24Widget />          
    </>
  );
}
