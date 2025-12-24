import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';

import { ByTimeSection } from '@widgets/ByTimeSection/ui/ByTimeSection';
import { ReviewsSection } from '@widgets/ReviewsSection/ui/ReviewsSection';
import { PromotionSection } from '@widgets/PromotionSection/ui/PromotionSection';

export default function Home() {
  return (
    <>
      <RoomsSection />

      <ByTimeSection />

      <PromotionSection />
      <ReviewsSection />
    </>
  );
}
