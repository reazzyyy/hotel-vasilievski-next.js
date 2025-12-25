import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';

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
