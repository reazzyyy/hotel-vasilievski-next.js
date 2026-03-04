import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';
import { RentSectionServer } from '@widgets/RentSection/ui/RentSectionServer';
// import { PriceListSection } from '@widgets/PriceListSection/ui/PriseListSection';
import {ConditionsSection} from '@widgets/ConditionsSections/index'

import { PriceList } from '@pages/price/ui/PriceList/PriceList';
import { getPrice } from '@shared/api/bitrix/price';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/rent');
}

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
