import { HeroSection } from './HeroSection';
import { TAGS, SLIDES, RATING } from '@pages/home/model';
import { getSalesSlides } from '@shared/api/bitrix/salesSlider';

export async function HeroSectionServer() {

  const slides = await getSalesSlides();
  return <HeroSection
    title="Отдых на природе на любой вкус"
    tags={TAGS}
    slides={slides}
    rating={RATING}
  />;
}
