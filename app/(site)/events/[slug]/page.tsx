import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import Image from 'next/image';
import { getEventBySlug, getEvents } from '@shared/api/bitrix/events/api';
import styles from './page.module.scss';
import { Gallery } from '@widgets/GallerySection';
import { InfoCardsSlider } from '@shared/ui/cardsSlider/infoCardsSlider';

export default async function EventPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;
  const EVENT = await getEventBySlug(slug);
  const SIMILAR_EVENTS = await getEvents();

  const EVENT_IMAGES = EVENT?.images.map((image) => ({ id: image, image: 'https://main.hotel-vasilevsky.ru' + image, alt: EVENT?.title ?? '' })) ?? [];

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Об отеле',
    href: '/about',
  }, {
    label: 'События',
    href: '/events',
  }, {
    label: EVENT?.title ?? '',
    href: `/events/${slug}`,
  }];

  return (<>
    <Breadcrumbs items={breadcrumbs} />
    <section className={styles.event}>
      <div className="container">
        <h1 className="title">{EVENT?.title}</h1>
        <div>
          <Gallery images={EVENT_IMAGES} />
        </div>
      </div>
    </section>

    {SIMILAR_EVENTS.length > 0 && (
      <section className={styles.similar}>
        <div className="container">
          <h2 className={styles.similar__title}>Похожие события</h2>
          <InfoCardsSlider cards={SIMILAR_EVENTS} href='/events' />
        </div>
      </section>
    )}

  </>);
}
