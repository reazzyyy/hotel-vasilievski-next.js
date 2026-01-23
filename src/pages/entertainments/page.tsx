import { HeroSection } from './ui/HeroSection/HeroSection';
import { GallerySection } from '@widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection';

export function EntertainmentsPage() {
  return (
    <>
      <HeroSection />
      <GallerySection images={GALLERY_ITEMS} />
    </>
  );
}
