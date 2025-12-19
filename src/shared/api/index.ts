type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type RequestOptions = {
  method?: HttpMethod;
  path: string;
  body?: unknown;
};

const baseUrl = process.env.NEXT_PUBLIC_API_URL;

export async function bitrixRequest<T>(options: RequestOptions): Promise<T | null> {
  if (!baseUrl) {
    return null;
  }

  const { path, method = 'GET', body } = options;

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return null;
  }

  return (await res.json()) as T;
}
