
import { GallerySection } from '@/widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection/model';
import { HeroSection } from './ui/HeroSection';

export function RestaurantPage() {
  return (
    <>
      <HeroSection/>
      <GallerySection images={GALLERY_ITEMS} />;
    </>
  );
}
