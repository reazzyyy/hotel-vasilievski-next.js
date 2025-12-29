type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type CacheOptions =
  | { cache: 'no-store' }
  | { revalidate?: number; tags?: string[] };

type RequestOptions = {
  method?: HttpMethod;
  path: string;
  body?: unknown;
} & CacheOptions;

const baseUrl = process.env.BITRIX_BASE_URL;

export async function bitrixRequest<T>(options: RequestOptions): Promise<T | null> {
  if (!baseUrl) {
    return null;
  }

  const { path, method = 'GET', body, ...cacheOptions } = options;

  // Определяем опции кэширования
  const fetchOptions: RequestInit & { next?: NextFetchRequestConfig } =
    'cache' in cacheOptions
      ? { cache: cacheOptions.cache }
      : { next: { revalidate: cacheOptions.revalidate ?? 86400, tags: cacheOptions.tags } };

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
    ...fetchOptions,
  });

  if (!res.ok) {
    return null;
  }

  return (await res.json()) as T;
}
