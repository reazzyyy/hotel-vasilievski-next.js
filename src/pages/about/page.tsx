
import { GallerySection } from '@widgets/GallerySection/ui/GallerySection';
import { GALLERY_ITEMS } from '@widgets/GallerySection/model/types';
import { HeroSection } from './ui/HeroSection';
import { HERO } from './model/HeroSection/types';
import { EventsSection } from '../../widgets/Events/ui/EventsSection';


export default function AboutPage() {
  return (
    <>
      <HeroSection {...HERO}/>

      <GallerySection images={GALLERY_ITEMS} />

      <EventsSection />
    </>
  );
}
