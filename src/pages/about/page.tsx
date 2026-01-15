import Link from 'next/link';
import { HeroSection } from './ui/HeroSection';
import styles from './page.module.scss';
import { EventsSection } from '../../widgets/Events/ui/EventsSection';

export default function AboutPage() {
  return (
    <>
      <EventsSection />
    </>
  );
}
