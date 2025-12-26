# HeroSection для главной страницы

Hero-секция, специфичная для главной страницы.

## Архитектура Hero-секций в FSD

В проекте hero-секции организованы следующим образом:

### Структура

```
src/
├── shared/
│   └── ui/
│       └── hero/              # Базовый переиспользуемый компонент Hero
│           ├── Hero.tsx        # Основной компонент с общей логикой
│           ├── Hero.module.scss
│           └── model/         # Типы и интерфейсы
│
└── pages/
    ├── home/
    │   └── ui/
    │       └── HeroSection/    # Hero для главной страницы
    ├── about/
    │   └── ui/
    │       └── HeroSection/    # Hero для страницы "О нас"
    └── [pageName]/
        └── ui/
            └── HeroSection/    # Hero для других страниц
```

### Почему в `pages`, а не в `widgets`?

**Размещение в `pages/[pageName]/ui/`** используется когда:
- ✅ Компонент специфичен для одной конкретной страницы
- ✅ Компонент не переиспользуется на других страницах
- ✅ Компонент является частью композиции конкретной страницы

**Размещение в `widgets/`** используется когда:
- ✅ Компонент переиспользуется на нескольких страницах
- ✅ Компонент является сложной композицией, используемой в разных контекстах

### Принципы

1. **shared/ui/hero** - базовый UI-компонент:
   - Общая структура и логика
   - Поддержка видео и изображений
   - Настраиваемый overlay
   - Не содержит специфичного контента

2. **pages/[pageName]/ui/HeroSection** - специфичные реализации:
   - Используют базовый компонент `Hero`
   - Определяют уникальный контент (заголовок, подзаголовок, кнопки)
   - Имеют свои стили для уникального дизайна
   - Привязаны к конкретной странице

### Использование

```tsx
// app/page.tsx (главная страница)
import { HeroSection } from '@pages/home/ui/HeroSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* другие секции */}
    </>
  );
}
```

### Создание нового Hero-секции для страницы

1. Создайте папку `src/pages/[pageName]/ui/HeroSection/`
2. Создайте компонент, используя базовый `Hero` из `@shared/ui`
3. Определите специфичные стили и контент
4. Импортируйте на нужной странице

Пример:
```tsx
// src/pages/rent/ui/HeroSection/HeroSection.tsx
import { Hero } from '@shared/ui';
import styles from './HeroSection.module.scss';

export function HeroSection() {
  return (
    <Hero
      background={{ image: '/rent-bg.jpg' }}
      overlay
      className={styles.hero}
    >
      <h1 className={styles.title}>Аренда номеров</h1>
      <p className={styles.subtitle}>Описание</p>
    </Hero>
  );
}
```

