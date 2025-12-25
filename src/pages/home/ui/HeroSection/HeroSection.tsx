'use client';

import { Button } from '@shared/ui';

import styles from './HeroSection.module.scss';
import clsx from 'clsx';

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={clsx(styles.container, 'container')}>
        <video src="/hero-bg.mp4" autoPlay muted loop className={styles.video} />
        <div className={styles.content}>
          <h1 className={styles.title}>Отдых на природе на любой вкус</h1>
          <p className={styles.subtitle}>
            Элитный коттеджный комплекс для комфортного отдыха на природе в 100 км от Самары
          </p>
          <div className={styles.actions}>
            <Button variant="primary" link="/rent">
              Забронировать номер
            </Button>
            <Button variant="secondary" link="/about">
              Узнать больше
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
