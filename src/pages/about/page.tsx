
import { GallerySection } from '@widgets/GallerySection/ui/GallerySection';
import { GALLERY_ITEMS } from '@widgets/GallerySection/model/types';

import Link from 'next/link';
import { HeroSection } from './ui/HeroSection';
import styles from './page.module.scss';
import { EventsSection } from '../../widgets/Events/ui/EventsSection';


export default function AboutPage() {
  return (
    <>

      <GallerySection images={GALLERY_ITEMS} />

      <EventsSection />

    </>
  );
}
