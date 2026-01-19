type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type CacheOptions = { cache: 'no-store' } | { revalidate?: number; tags?: string[] };

type RequestOptions = {
  method?: HttpMethod;
  path: string;
  body?: unknown;
} & CacheOptions;

const baseUrl = process.env.BITRIX_BASE_URL;
const isDev = process.env.NODE_ENV === 'development';

export async function bitrixRequest<T>(options: RequestOptions): Promise<T | null> {
  if (!baseUrl) {
    if (isDev) {
      console.warn('[bitrixRequest] BITRIX_BASE_URL не установлен');
    }
    return null;
  }

  const { path, method = 'GET', body, ...cacheOptions } = options;
  const url = `${baseUrl}${path}`;
  console.log(url);
  // Определяем опции кэширования
  const fetchOptions: RequestInit =
    'cache' in cacheOptions
      ? { cache: cacheOptions.cache }
      : { next: { revalidate: cacheOptions.revalidate ?? 86400, tags: cacheOptions.tags } };

  try {
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
      ...fetchOptions,
    });

    if (!res.ok) {
      if (isDev) {
        console.error(`[bitrixRequest] HTTP ${res.status}: ${res.statusText}`, { url, method });
      }
      return null;
    }

    return (await res.json()) as T;
  } catch (error) {
    if (isDev) {
      console.error('[bitrixRequest] Ошибка запроса:', error, { url, method });
    }
    return null;
  }
}
