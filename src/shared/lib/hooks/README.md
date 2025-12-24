# Shared Hooks

## useDebouncedCallback

Хук для создания debounced версии callback функции. Полезен для оптимизации обработчиков событий, которые вызываются очень часто (scroll, resize, input и т.д.).

### Использование

```typescript
import { useDebouncedCallback } from '@shared/lib';

function MyComponent() {
  const handleSearch = (query: string) => {
    // API запрос
    console.log('Searching for:', query);
  };

  const debouncedSearch = useDebouncedCallback(handleSearch, 300);

  return (
    <input 
      onChange={(e) => debouncedSearch(e.target.value)} 
      placeholder="Search..."
    />
  );
}
```

### Параметры

- `callback: T` - функция, которую нужно debounce
- `delay: number` - задержка в миллисекундах

### Возвращает

Debounced версию переданной функции

### Примеры

**Resize обработчик:**
```typescript
const checkIsMobile = () => {
  setIsMobile(window.innerWidth <= 768);
};

const debouncedCheck = useDebouncedCallback(checkIsMobile, 150);

useEffect(() => {
  window.addEventListener('resize', debouncedCheck);
  return () => window.removeEventListener('resize', debouncedCheck);
}, [debouncedCheck]);
```

**Поиск с автозаполнением:**
```typescript
const fetchSuggestions = async (query: string) => {
  const results = await api.search(query);
  setSuggestions(results);
};

const debouncedFetch = useDebouncedCallback(fetchSuggestions, 500);
```

### Особенности

- ✅ Автоматическая очистка timeout при размонтировании компонента
- ✅ Поддержка TypeScript с полным выводом типов
- ✅ Мемоизация callback для избежания лишних перерендеров
- ✅ Безопасность при изменении callback функции

