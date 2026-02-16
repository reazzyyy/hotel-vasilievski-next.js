import type { GalleryItemsList } from '@shared/api/bitrix/gallery';
import type { InfoCardProps } from '@shared/ui/InfoCard';

const url = process.env.NEXT_PUBLIC_SITE_BASE_URL;

export const mapGalleryImagePath = (images: GalleryItemsList): GalleryItemsList => {
  return images.map(item => ({ ...item, image: url + item.image })) || [];
};

export const mapEventsImagePath = (items: InfoCardProps[]) => {
  return items.map(item => ({ ...item, images: url + item.images }));
};

export const mapImagesInArray = (array: string[]) => {
  return array.map(item => (url + item));
};

export const mapImagePath = (image: string) => {
  return url + image;
};
