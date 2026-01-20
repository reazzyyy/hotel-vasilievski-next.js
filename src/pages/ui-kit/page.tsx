import Link from 'next/link';
import styles from './page.module.scss';
import Button from '@shared/ui/button';
import Image from 'next/image';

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

      <section className={styles['section-typography']}>
        <h2>Кнопки</h2>
        <Button>Primary</Button>
        <Button variant="primary" disabled>
          Primary disabled
        </Button>
        <Button variant="primary">
          <Image src="/_static/globe.svg" alt="arrow-right" width={16} height={16} />
          Primary with icon
        </Button>
        <Button variant="icon">
          <Image src="/_static/arrow-right.svg" alt="arrow-right" width={16} height={16} />
        </Button>
        <Button variant="icon-secondary">
          <Image src="/_static/arrow-right.svg" alt="arrow-right" width={16} height={16} />
        </Button>
        <Button variant="icon-white">
          <Image src="/_static/arrow-right.svg" alt="arrow-right" width={16} height={16} />
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="secondary" disabled>
          Secondary disabled
        </Button>
        <Button variant="secondary">
          <Image src="/_static/globe.svg" alt="arrow-right" width={16} height={16} />
          Secondary with icon
        </Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="tertiary" disabled>
          Tertiary disabled
        </Button>
        <Button variant="tertiary">
          <Image src="/_static/globe.svg" alt="arrow-right" width={16} height={16} />
          Tertiary with icon
        </Button>
      </section>

      <Link href="/">На главную</Link>
    </div>
  );
}
