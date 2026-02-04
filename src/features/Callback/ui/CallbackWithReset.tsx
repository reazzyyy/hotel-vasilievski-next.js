'use client';

import { usePathname } from 'next/navigation';
import { Callback } from './Callback';
import type { CallbackProps } from '../model';

/**
 * Обёртка Callback с key={pathname}.
 * При переходе на другую страницу компонент полностью перемонтируется,
 * сбрасывая форму, состояние успеха и ошибки.
 */
export function CallbackWithReset(props: CallbackProps & { id?: string }) {
  const pathname = usePathname();
  return <Callback key={pathname} {...props} />;
}
