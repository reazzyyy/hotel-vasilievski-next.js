import { ReactNode } from 'react';
import type { Gallery } from '@shared/api/bitrix/gallery';



export type GallerySectionProps = Gallery & {
  children?: ReactNode;
  className?: string;
};
