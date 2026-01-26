import styles from './page.module.scss';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getEventById } from '@shared/api/bitrix/events';
import Image from 'next/image';


const breadcrumbs = [...BREADCRUMBS_ITEMS, {
  label: 'Об отеле',
  href: '/about',
}, {
  label: 'События',
  href: '/events',
}];

export default async function EventPage({ params }: { params: Promise<{ id: string; }>; }) {
  const { id } = await params;

  const event = await getEventById(id);

  breadcrumbs.push({
    label: event?.title ?? '',
    href: `/events/${id}`,
  });
  return (<>
    <Breadcrumbs items={breadcrumbs} />
    <h1 className="title">{event?.title}</h1>
    <div className={styles.content}>
      {event?.images.map((image) => (
        <Image key={image} src={image} alt={event?.title ?? ''} width={100} height={100} />
      ))}
    </div>
  </>);
}
