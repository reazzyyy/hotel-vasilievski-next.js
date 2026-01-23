import { ServiceCard } from '@shared/ui/serviceCard';
import { getPromotionsPerPage } from '@shared/api/bitrix/promotion';
import { Pagination } from '@features/Pagination';
import { cookies } from 'next/headers';
import clsx from 'clsx';
import styles from './promotion.module.scss';

export default async function PromotionPage({ searchParams }: { searchParams: Promise<{ page?: string; }>; }) {
  const { page: pageParam } = await searchParams;
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';
  const limit = isMobile ? 2 : 16;
  const page = Number(pageParam ?? 1);

  const { items, totalPages } = await getPromotionsPerPage(page, limit);
  return (
    <section className={styles['promotion']}>
      <h1>Акции</h1>
      <div className={clsx('container', styles['promotion__container'])}>
        {items.map((item) => (
          <ServiceCard key={item.id} {...item} href={`/promotion/${item.id}`} />
        ))}

        <Pagination page={page} total={totalPages} />
      </div>
    </section>
  );
}
