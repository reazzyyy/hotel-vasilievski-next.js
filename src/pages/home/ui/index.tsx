import { HeroSection } from './HeroSection';
import { RoomsSectionServer } from '@widgets/RoomsSection';
import { IntroModalBanner } from '@widgets/IntroModalBanner';
import { ReviewsSection } from '@widgets/ReviewsSection';
import { PromotionSection } from '@widgets/PromotionSection';
import { FaqSection } from '@widgets/faqSection';
import { AboutHotelSection } from '@widgets/AboutHotelSection';
import { StartWidgetSection } from '@widgets/StartWidgetSection';
import { NewsSection } from '@widgets/NewsSection';
import { Callback } from '@features/Callback';
import { ByTimeSection } from './ByTimeSection';



export default function HomePage() {
  return (
    <>
      <HeroSection />

      <StartWidgetSection />

      <IntroModalBanner />

      <RoomsSectionServer />

      <ByTimeSection />

      <Callback
        title="И еще >20 видов развлечений!"
        description="Оставьте ваш номер телефона, и мы расскажем вам, как классно провести время в нашем отеле!"
      />

      <PromotionSection />

      <AboutHotelSection />

      <ReviewsSection />

      <FaqSection />

      <NewsSection />
    </>
  );
}
