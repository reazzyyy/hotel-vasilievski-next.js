import FD24Widget from './FD24Widget';
import Button from '@shared/ui/button/Button';
import Image from 'next/image';
import styles from './HeroSection.module.scss';
import clsx from 'clsx';

import { Rating, Slide, Tag } from '../../model';
import HeroSlider from './HeroSlider';

console.log('🏨 HeroSection build version: 13.01.2026 19:00');

type HeroSectionProps = {
  title: string;
  tags: Tag[];
  rating: Rating;
  slides: Slide[];
};
export function HeroSection({ title, tags, slides, rating }: HeroSectionProps) {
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
              <span className={styles['rating-title-text']}>{rating.service}</span>
            </div>
            <div className={styles['rating-wrapper']}>
              <div className={styles['rating-value']}>
                <h3 className={styles['rating-value-title']}>{rating.score}</h3>
                <span className={styles['rating-value-text']}>{rating.scoreLabel}</span>
              </div>
              <div className={styles['rating-value']}>
                <h3 className={styles['rating-value-title']}>{rating.reviews}</h3>
                <span className={styles['rating-value-text']}>{rating.reviewsLabel}</span>
              </div>
            </div>

            <Button variant="transparent" link={rating.link} className={styles['rating-button']}>
            {rating.buttonLabel}
            </Button>
          </div>

          <div className={styles.content}>
            <h1 className={styles.title}>{title}</h1>

            <div className={styles.actions}>
              <ul className={styles.tags}>
              {tags.map((tag, index) => (
                  <li className={styles.tag} key={index}>
                    <Image src={tag.icon} alt={tag.text} width={24} height={24} unoptimized={false} />
                    <span className={styles.tagText}>{tag.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className={styles.slider}>
          <HeroSlider slides={slides}/>
          </div>
        </div>
        <div id="start-widget" className={styles['start-widget']}></div>
      </section>
      <FD24Widget />          
    </>
  );
}
