'use client';

import clsx from 'clsx';
import Image from 'next/image';

import type { HeroProps } from './model';

import styles from './Hero.module.scss';

export function Hero({ title, subtitle, background, overlay = true, className, children }: HeroProps) {
  return (
    <section className={clsx(styles.hero, className)}>
      {background?.video && (
        <video className={styles.background} autoPlay loop muted playsInline>
          <source src={background.video} type="video/mp4" />
        </video>
      )}
      {background?.image && (
        <Image
          src={background.image}
          alt="Hero background"
          fill
          className={styles.background}
          priority
          style={{ objectFit: 'cover' }}
        />
      )}
      {overlay && <div className={styles.overlay} />}
      <div className={styles.content}>
        {typeof title === 'string' ? <h1 className={styles.title}>{title}</h1> : title}
        {subtitle && (typeof subtitle === 'string' ? <p className={styles.subtitle}>{subtitle}</p> : subtitle)}
        {children}
      </div>
    </section>
  );
}

