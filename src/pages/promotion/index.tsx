import styles from './page.module.scss';
import clsx from 'clsx';
import { ServiceCard } from '@shared/ui/serviceCard';
import { getPromotionsPerPage } from '@shared/api/bitrix/promotion';
import { Pagination } from '@features/Pagination';
import { cookies } from 'next/headers';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export default async function PromotionPage({ searchParams }: { searchParams: Promise<{ page?: string; }>; }) {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Акции',
    href: '/discounts',
  }];
  const { page: pageParam } = await searchParams;
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';
  const limit = isMobile ? 2 : 16;
  const page = Number(pageParam ?? 1);

  const { items, totalPages } = await getPromotionsPerPage(page, limit);
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles['promotion']}>
        <h1>Акции</h1>
        <div className={clsx('container', styles['promotion__container'])}>
          {items.map((item) => (
            <ServiceCard key={item.id} {...item} className={styles['promotion__card']} href={`/discounts/${item.slug ?? item.id}`} isMobile={isMobile} />
          ))}

          <Pagination page={page} total={totalPages} path='/discounts' />
        </div>
      </section>
    </>
  );
}
