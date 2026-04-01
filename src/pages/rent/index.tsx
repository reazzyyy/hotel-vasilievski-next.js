import { RentSectionServer } from '@widgets/RentSection/ui/RentSectionServer';
import { ConditionsSection } from '@widgets/ConditionsSections/index';

import { PriceList } from '@pages/price/ui/PriceList/PriceList';
import { getPrice } from '@shared/api/bitrix/price';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import styles from './page.module.scss';
import { CONDITIONS_SECTION } from '@/widgets/ConditionsSections/model';

export default async function RentPage() {
  const PRICE_LIST = await getPrice();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Аренда коттеджей',
    href: '/rent',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>

      <PriceList items={PRICE_LIST || []} className={styles['rent__pricelist']} />

      <RentSectionServer />

      <ConditionsSection {...CONDITIONS_SECTION} />
    </>
  );
}
