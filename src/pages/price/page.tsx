
import { PriceList } from './index';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { parseTableFromHtml } from '@shared/ui/table/helper';
import { getPrice } from '@shared/api/bitrix/price';

export async function PricePage() {
  const PRICE_LIST = await getPrice();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Прайс-лист',
    href: '/price',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <PriceList items={PRICE_LIST || []} />
    </>
  );
}
