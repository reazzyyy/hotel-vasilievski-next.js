import Link from 'next/link';
import styles from './page.module.scss';

export default function UiKitPage() {
  return (
    <div className={styles.container}>
      <h1>UI Kit — типографика</h1>

      <section className={styles['section-typography']}>
        <h2>Типографика (глобальные заголовки)</h2>
        <p>
          Ниже примеры семантических тегов, которые стилизуются через <code>app/globals.scss</code>.
        </p>

        <h1>Заголовок H1 — большой</h1>
        <h2>Заголовок H2 — секция</h2>
        <h3>Заголовок H3 — подзаголовок</h3>
        <h4>Заголовок H4 — мелкий заголовок</h4>
        <p>Базовый текст абзаца. Используется для обычных описаний, параграфов и длинных текстов в макетах.</p>
        <span className={'text-sm'}>Текст в span для подписей/лейблов.</span>
      </section>

      <Link href="/">На главную</Link>
    </div>
  );
}

