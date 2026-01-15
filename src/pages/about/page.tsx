import Link from 'next/link';
import { HeroSection } from './ui/HeroSection';
import styles from './page.module.scss';
import { HERO } from './model/HeroSection/types';

export default function AboutPage() {
  return (
    <>
      <HeroSection {...HERO}/>
      <div className={styles.page}>
        <article className={styles.content}>
          <h1 className={styles.title}>О проекте</h1>
          <p className={styles.text}>
            В проекте используется Next.js (App Router) и интеграция с Bitrix REST API. Архитектура строится по
            принципам Feature-Sliced Design: данные и логика разделяются по слоям shared / entities / features /
            widgets, а страницы собирают готовые виджеты.
          </p>
          <p className={styles.text}>
            Для работы с Bitrix укажите <code>NEXT_PUBLIC_API_URL</code> в окружении. Далее REST-клиенты и модели будут
            располагаться в <code>src/shared/api</code>.
          </p>
          <Link href="/" className={styles.text}>
            На главную
          </Link>
        </article>
      </div>
    </>
  );
}
