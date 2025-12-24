import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';

import { ByTimeSection } from '@widgets/ByTimeSection/ui/ByTimeSection';

import { PromotionSection } from '@widgets/PromotionSection/ui/PromotionSection';

import { FaqSection } from '@widgets/faqSection/ui/faqSection';

export default function Home() {
  return (
    <>
      <RoomsSection />

      <ByTimeSection />

      <PromotionSection />

      <FaqSection />
    </>
  );
}
