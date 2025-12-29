import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';

import { IntroModalBanner } from '@widgets/IntroModalBanner/ui/IntroModalBanner';

import { ByTimeSection } from '@widgets/ByTimeSection/ui/ByTimeSection';
import { ReviewsSection } from '@widgets/ReviewsSection/ui/ReviewsSection';
import { PromotionSection } from '@widgets/PromotionSection/ui/PromotionSection';

import { FaqSection } from '@widgets/faqSection/ui/FaqSection';

import { AboutHotelSection } from '@widgets/AboutHotelSection/ui/AboutHotelSection';

import { HeroSection } from '@pages/home/ui/HeroSection';

import { NewsSection } from '@widgets/NewsSection/ul/NewsSection';


export default function Home() {
  return (
    <>
      <HeroSection />

      <IntroModalBanner />

      <RoomsSection />

      <ByTimeSection />

      <PromotionSection />

      <ReviewsSection />

      <FaqSection />

      <NewsSection />

      <AboutHotelSection />
    </>
  );
}
