import { RentSectionServer } from '@widgets/RentSection/ui/RentSectionServer';
import { ConditionsSection } from '@widgets/ConditionsSections/index';

import { PriceList } from '@pages/price/ui/PriceList/PriceList';
import { getPrice } from '@shared/api/bitrix/price';

export default async function RentPage() {
  const PRICE_LIST = await getPrice();

  return (
    <>
      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>

      <PriceList items={PRICE_LIST || []} />

      <RentSectionServer />

      <ConditionsSection />
    </>
  );
}
