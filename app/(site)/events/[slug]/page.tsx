import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import Image from 'next/image';
import { getEventBySlug } from '@shared/api/bitrix/events/api';

export default async function EventPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Об отеле',
    href: '/about',
  }, {
    label: 'События',
    href: '/events',
  }, {
    label: event?.title ?? '',
    href: `/events/${slug}`,
  }];

  return (<>
    <Breadcrumbs items={breadcrumbs} />
    <h1 className="title">{event?.title}</h1>
    <div>
      {event?.images.map((image) => (
        <Image key={image} src={'https://main.hotel-vasilevsky.ru' + image} alt={event?.title ?? ''} width={100} height={100} />
      ))}
    </div>
  </>);
}
