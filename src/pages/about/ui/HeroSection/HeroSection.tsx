'use client';

import { Hero } from '@shared/ui';

import styles from './HeroSection.module.scss';

export function HeroSection() {
  return (
    <Hero
      background={{ image: '/about-hotel/about-card-1.png' }}
      overlay
      className={styles.hero}
    >
      <div className={styles.content}>
        <h1 className={styles.title}>О парк-отеле «Васильевский»</h1>
        <p className={styles.subtitle}>
          Узнайте больше о нашем комплексе, его истории и уникальных возможностях для отдыха
        </p>
      </div>
    </Hero>
  );
}

