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

