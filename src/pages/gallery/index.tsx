import { GallerySection } from '@widgets/GallerySection/ui/GallerySection';
import { GALLERY_ITEMS_ALL } from './model';
import { GalleryItemsList } from '@shared/ui/galleryItem/model';
import { Button } from '@shared/ui';

export function GalleryPage({ images }: GalleryItemsList) {
  return <GallerySection images={GALLERY_ITEMS_ALL} />;
}
