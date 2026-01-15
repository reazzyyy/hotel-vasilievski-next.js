import { GallerySection } from '@widgets/GallerySection/ui/GallerySection';
import { GALLERY_ITEMS } from '@widgets/GallerySection/model/types';

export default function AboutPage() {
  return (
    <>
      <GallerySection images={GALLERY_ITEMS} />
    </>
  );
}
