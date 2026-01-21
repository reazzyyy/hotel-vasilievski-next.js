import { HERO_IMAGES } from './model';
import { HeroSection } from './ui/HeroSection/HeroSection';
import { GallerySection } from '@widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection';

export function EntertainmentsPage() {
  return (
    <>
      <HeroSection {...HERO_IMAGES}></HeroSection>
      <GallerySection images = {GALLERY_ITEMS}></GallerySection>
    </>
  );
}
