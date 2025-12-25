export const isServer = typeof window === 'undefined';

export function safeJson<T>(value: unknown, fallback: T): T {
  return (value as T) ?? fallback;
}

export * from './hooks';
