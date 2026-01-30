
import { PriceList } from './index';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';


export function PricePage() {

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Прайс-лист',
    href: '/price',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <PriceList/>
    </>
  );
}
