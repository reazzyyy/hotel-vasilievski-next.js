import { HeroSection } from './HeroSection';
import { TAGS, SLIDES, RATING } from '@pages/home/model';

export function HeroSectionServer() {
  return <HeroSection
    title="Отдых на природе на любой вкус"
    tags={TAGS}
    slides={SLIDES}
    rating={RATING}
  />;
}
