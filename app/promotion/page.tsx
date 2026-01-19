import { PromotionCard } from '@entities/promotion';
import { getPromotionsPerPage } from '@shared/api/bitrix/promotion';
import { Pagination } from '@features/Pagination';


export default async function PromotionPage({ searchParams }: { searchParams: Promise<{ page?: string; }>; }) {
  const { page: pageParam } = await searchParams;
  const limit = 16;
  const page = Number(pageParam ?? 1);

  // const { items, total } = await getPromotionsPerPage(page, limit);
  return (
    <section>
      <h1>Акции</h1>
      <div className="container">
        {/* {items.map((item) => (
          <PromotionCard key={item.id} {...item} />
        ))} */}

        <Pagination page={page} total={12} />
      </div>
    </section>
  );
}
