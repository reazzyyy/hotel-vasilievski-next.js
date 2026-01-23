import { GallerySection } from '@widgets/GallerySection';
import { GALLERY_ITEMS_ALL } from './model';

export function GalleryPage() {
  return <GallerySection images={GALLERY_ITEMS_ALL} />;
}
