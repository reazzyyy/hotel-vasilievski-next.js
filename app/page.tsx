import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';

import { ByTimeSection } from '@widgets/ByTimeSection/ui/ByTimeSection';

import { PromotionSection } from '@widgets/PromotionSection/ui/PromotionSection';

import { AboutHotelSection } from '@widgets/AboutHotelSection/ui/AboutHotelSection';

export default function Home() {
  return (
    <>
      <RoomsSection />

      <ByTimeSection />

      <PromotionSection />

      <AboutHotelSection />
    </>
  );
}
