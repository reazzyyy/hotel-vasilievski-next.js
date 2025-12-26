import { YMap } from '@yandex/ymaps3-types';

import '@yandex/ymaps3-default-ui-theme';

import '@yandex/ymaps3-context-menu';
import '@yandex/ymaps3-drawer-control';
import '@yandex/ymaps3-minimap';
import '@yandex/ymaps3-resizer';
import '@yandex/ymaps3-signpost';
import '@yandex/ymaps3-spinner';

declare global {
  namespace React {
    type ReactNode = import('react').ReactNode;
    type ComponentType<P = {}> = import('react').ComponentType<P>;
    type FC<P = {}> = import('react').FC<P>;
  }
  const ReactDOM: typeof import('react-dom18');
  const Vue: typeof import('@vue/runtime-dom');
  let map: YMap;

  interface Window {
    map: YMap;
  }
}

export {};
