import type { GalleryItem } from '@shared/api/bitrix/gallerey/';
import { ReactNode } from 'react';

export type GalleryItemProps = GalleryItem;

export type GalleryItemsList = {
  images: GalleryItem[];
  children?: ReactNode;
  className?: string;
};
