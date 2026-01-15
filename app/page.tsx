import { RoomsSectionServer } from '@widgets/RoomsSection';

import { IntroModalBanner } from '@widgets/IntroModalBanner/ui/IntroModalBanner';

import { ByTimeSection } from '@widgets/ByTimeSection/ui/ByTimeSection';
import { ReviewsSection } from '@widgets/ReviewsSection/ui/ReviewsSection';
import { PromotionSection } from '@widgets/PromotionSection/ui/PromotionSection';

import { FaqSection } from '@widgets/faqSection/ui/FaqSection';

import { AboutHotelSection } from '@widgets/AboutHotelSection/ui/AboutHotelSection';

import { HeroSection } from '@pages/home/ui/HeroSection';
import { StartWidgetSection } from '@pages/home/ui/HeroSection/StartWidgetSection/StartWidgetSection';

import { NewsSection } from '@widgets/NewsSection/ul/NewsSection';
import { Callback } from '@features/Сallback/ui/Callback';

export default function Home() {
  return (
    <>
      <HeroSection />

      <StartWidgetSection />

      <IntroModalBanner />

      <RoomsSectionServer />

      <ByTimeSection />

      <Callback
        title="И еще >20 видов развлечений!"
        description="Оставьте ваш номер телефона, и мы расскажем вам, как классно провести время в нашем отеле!"
      />

      <PromotionSection />

      <AboutHotelSection />

      <ReviewsSection />

      <FaqSection />

      <NewsSection />
    </>
  );
}
