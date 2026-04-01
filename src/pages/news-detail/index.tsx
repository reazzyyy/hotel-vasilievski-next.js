import Image from 'next/image';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getNewsItemBySlug, getNews } from '@shared/api/bitrix/news';
import styles from './page.module.scss';
import { InfoCardsSlider } from '@shared/ui';

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const news = await getNewsItemBySlug(slug);

  const SIMILAR_NEWS = await getNews();

  const breadcrumbs = [
    ...BREADCRUMBS_ITEMS,
    {
      label: 'Новости',
      href: '/news',
    },
    {
      label: news?.title || '',
      href: `/news/${slug}`,
    },
  ];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles['news-detail']}>
        <div className="container">
          <h1 className={styles['news-detail__title']}>{news?.title}</h1>

          <div className={styles['news-detail__wrapper']}>
            {(news?.description?.[0] || news?.subtitle) && (
              <div className={styles['news-detail__content']}>
                <h3>{news?.subtitle}</h3>

                <div
                  className={styles['news-detail__info']}
                  dangerouslySetInnerHTML={{ __html: String(news?.description) }}
                ></div>
              </div>
            )}

            {news?.image && (
              <Image
                className={styles['news-detail__image']}
                src={'https://hotel-vasilevsky.ru' + news?.image}
                alt={news?.title}
                width={850}
                height={400}
              />
            )}
          </div>
        </div>
      </section>

      <section className={styles['similar']}>
        <div className="container">
          <h2 className={styles['similar__title']}>Похожие новости</h2>
          <InfoCardsSlider cards={SIMILAR_NEWS} href="/news" />
        </div>
      </section>
    </>
  );
}
