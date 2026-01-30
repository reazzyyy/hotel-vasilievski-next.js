import styles from './page.module.scss';
import { InfoCard } from '@shared/ui/InfoCard/InfoCard';
import clsx from 'clsx';
import { Pagination } from '@features/Pagination';
import { cookies } from 'next/headers';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getNewsPerPage } from '@shared/api/bitrix/news';

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ page?: string; }>; }) {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Новости',
    href: '/news',
  }];

  const { page: pageParam } = await searchParams;
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';
  const limit = isMobile ? 2 : 16;
  const page = Number(pageParam ?? 1);
  const { items: NEWS_CARDS, totalPages } = await getNewsPerPage(page, limit);


  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles.news}>
        <h1 className={styles['news__title']}>Новости</h1>
        <div className={clsx('container', styles['news__container'])}>
          {NEWS_CARDS.map((card) => (
            <InfoCard key={card.id} {...card} path='/news/' />
          ))}

        </div>
      </section>
      <Pagination page={page} total={totalPages} path='/news' />
    </>
  );
}
