## Проект: Next.js + Bitrix REST (FSD)

## Node v20.19.6

### Запуск
- `npm run dev` — dev-сервер
- `npm run build` — прод-билд
- `npm run start` — старт собранного
- `npm run lint` — eslint
- `npm run lint:styles` — stylelint

### Окружение
Создайте `.env.local`:
```
NEXT_PUBLIC_API_URL=https://your-bitrix-host/rest
```

### Архитектура (Feature-Sliced Design)
- `app/` — маршруты (App Router)
- `src/shared/` — переиспользуемые модули  
  - `api/` — HTTP-клиенты (Bitrix REST)  
  - `lib/` — утилиты/конфиги  
  - `ui/` — базовые UI-компоненты
- `src/entities/` — доменные сущности
- `src/features/` — пользовательские сценарии
- `src/widgets/` — виджеты/компоновки

ESLint настроен с `boundaries`, чтобы слои не нарушали зависимости (shared не импортирует верхние слои и т.д.).



### Что дальше
- Расширить `shared/ui` (формы, типовые кнопки/линки).

# Feature-Sliced Design (FSD)

Простые правила для команды при разработке **многостраничного сайта (Next.js + App Router)**.

---
#FSD Краткая инструкция

## 1. Главное правило

> **Мы раскладываем код не по типу файлов, а по смыслу.**

❌ Не «все компоненты в components»
✅ А «кто за что отвечает»

---

## 2. Слои FSD — простыми словами

| Слой         | Что это значит                                |
| ------------ | --------------------------------------------- |
| **shared**   | Общие примитивы без бизнес-смысла             |
| **entities** | Бизнес-сущности (товар, статья, пользователь) |
| **features** | Действия пользователя                         |
| **widgets**  | Крупные блоки страницы                        |
| **pages**    | Конкретные страницы сайта                     |
| **app**      | Роутинг Next.js (НЕ бизнес-логика)            |

---

## 3. Где должны жить секции страницы?

> **Секция страницы = widgets**

Примеры секций:

* Hero
* Benefits
* Catalog preview
* FAQ
* Contacts
* CTA

```txt
src/widgets/
├── hero/
├── benefits/
├── catalog-preview/
├── faq/
└── contacts/
```

📌 Если блок можно переиспользовать → `widgets`
📌 Если блок строго уникален → `pages`

---

## 4. Где карточки товара?

> **Карточка = UI представление сущности**

```txt
src/entities/product/
├── ui/
│   ├── ProductCard.tsx
│   └── ProductRow.tsx
├── model/
├── api/
└── index.ts
```

📌 Неважно, где используется карточка
📌 Если это «товар» → `entities/product`

---

## 5. Где формы?

> **Форма = feature (действие пользователя)**

```txt
src/features/
├── order-product/
│   ├── ui/OrderForm.tsx
│   ├── model/
│   └── index.ts
├── feedback/
└── subscribe/
```

📌 Одна форма = одна feature

---

## 6. Где header и footer?

> **Header и Footer = widgets**

```txt
src/widgets/
├── header/
│   ├── ui/Header.tsx
│   └── index.ts
└── footer/
```

Почему не shared:

* крупные блоки
* собирают entities и features
* содержат логику

---

## 7. Где кнопки, инпуты, модалки?

> **shared/ui**

```txt
src/shared/ui/
├── Button/
├── Input/
├── Select/
├── Modal/
└── Typography/
```

📌 Эти компоненты:

* не знают бизнес
* не знают страницы
* переиспользуются везде

---

## 8. Где живёт страница целиком?

> **pages (FSD)**

```txt
src/pages/
├── home/
│   ├── ui/HomePage.tsx
│   └── index.ts
├── catalog/
└── contacts/
```

```tsx
export function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <CatalogPreview />
      <FAQ />
    </>
  );
}
```

📌 Страница = композиция widgets

---

## 9. Где app router?

```txt
app/
├── page.tsx
├── catalog/page.tsx
└── layout.tsx
```

```tsx
import { HomePage } from '@/pages/home';

export default function Page() {
  return <HomePage />;
}
```

📌 `app` — только роутинг
📌 `app` не содержит бизнес-логику

---

## 10. Как понять, куда класть компонент?

Задай вопрос:

1️⃣ Это примитив (кнопка, инпут)?
→ **shared**

2️⃣ Это сущность бизнеса?
→ **entities**

3️⃣ Это действие пользователя?
→ **features**

4️⃣ Это крупный блок страницы?
→ **widgets**

5️⃣ Это сборка страницы?
→ **pages**

---

## 11. Краткая таблица

| Что             | Где      |
| --------------- | -------- |
| Кнопка          | shared   |
| Инпут           | shared   |
| Карточка товара | entities |
| Форма           | features |
| Хедер           | widgets  |
| Футер           | widgets  |
| Hero-секция     | widgets  |
| FAQ-секция      | widgets  |
| Страница        | pages    |
| Роутинг         | app      |

---

