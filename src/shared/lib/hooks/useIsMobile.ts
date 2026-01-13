import { useLayoutEffect, useState } from 'react';
import { useDebouncedCallback } from './useDebouncedCallback';

/**
 * Хук для определения мобильной версии на основе ширины окна
 * @param breakpoint - ширина в пикселях, ниже которой считается мобильной версией (по умолчанию 768)
 * @returns boolean | null - true если мобильная версия, false если десктоп, null пока не определили
 */
export function useIsMobile(breakpoint: number = 768): boolean | null {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  const debouncedCheckIsMobile = useDebouncedCallback(() => {
    setIsMobile(window.innerWidth <= breakpoint);
  }, 150);

  useLayoutEffect(() => {
    // Initial check - runs synchronously before paint
    setIsMobile(window.innerWidth <= breakpoint);

    window.addEventListener('resize', debouncedCheckIsMobile);

    return () => {
      window.removeEventListener('resize', debouncedCheckIsMobile);
    };
  }, [debouncedCheckIsMobile, breakpoint]);

  return isMobile;
}

