import { ReactNode } from 'react';

export type GalleryItemProps = {
  id: string;
  image: string;
  alt?: string;
  category?: string;
};

export type GalleryItemsList = {
  images: GalleryItemProps[];
  children?: ReactNode;
  className?: string;
};
