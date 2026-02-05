import type { GalleryItem } from '@shared/api/bitrix/gallery/';
import { ReactNode } from 'react';


export type GallerySectionProps = {
  images: GalleryItem[];
  children?: ReactNode;
  className?: string;
};
