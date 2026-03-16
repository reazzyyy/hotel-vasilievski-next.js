import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import { RENT_DETAIL_DATA, RENT_DETAIL_INFO } from './types';
import styles from './page.module.scss';
import type { Metadata } from 'next';
import { VerticalSlider } from '@shared/ui/VerticalSlider/VerticalSlider';
import Image from 'next/image';
import { Button, InfoCardsSlider } from '@shared/ui';
import { PriceSlider } from '@shared/ui/PriceSlider/PriceSlider';
import { PriceList } from '@/pages/price/index';
import { getPrice } from '@shared/api/bitrix/price';
import { ConditionsSection } from '@widgets/ConditionsSections/ui/ConditionsSections';
import { getRooms } from '@/shared/api/bitrix/rooms';
import { RoomSimilarSlider } from '@shared/ui/RoomSimilarSlider/RoomSimilarSlider';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return getSeoMetadata(`/rent/${slug}`);
}

export default async function RentDetailPage({ params }: Props) {
  const { slug } = await params;

  const data = RENT_DETAIL_DATA;

  const dataInfo = RENT_DETAIL_INFO;

  const breadcrumbs = [
    ...BREADCRUMBS_ITEMS,
    {
      label: 'Аренда коттеджей в Самарской области',
      href: '/rent',
    },
    {
      label: RENT_DETAIL_DATA?.title || '',
      href: `/rent/${slug}`,
    },
  ];

  const images =
    RENT_DETAIL_DATA?.images?.map((image, index) => ({
      id: String(index),
      src: image,
      alt: `${RENT_DETAIL_DATA?.title}`,
    })) || [];

  const PRICE_LIST = await getPrice();

  const rooms = await getRooms();

  return (
    <>
      <section className={styles['rent-detail']}>
        <Breadcrumbs items={breadcrumbs} />
        <div className="container">
          <div className={styles['rent-detail__gallery']}>
            <VerticalSlider images={images} />
            <div className={styles['rent-detail__relation']}>
              <div className={styles['rent-detail__wrapper']}>
                <h2 className={styles['rent-detail__title']}>{data.title}</h2>
                <div className={styles['rent-detail__characteristics']}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 3H21M21 3V9M21 3L14 10M9 21H3M3 21V15M3 21L10 14" stroke="#838A8D" />
                  </svg>
                  <p>{data.characteristics.area}</p>
                  <hr />
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21M22 20.9999V18.9999C21.9993 18.1136 21.7044 17.2527 21.1614 16.5522C20.6184 15.8517 19.8581 15.3515 19 15.1299M16 3.12988C16.8604 3.35018 17.623 3.85058 18.1676 4.55219C18.7122 5.2538 19.0078 6.11671 19.0078 7.00488C19.0078 7.89305 18.7122 8.75596 18.1676 9.45757C17.623 10.1592 16.8604 10.6596 16 10.8799M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z"
                      stroke="#838A8D"
                    />
                  </svg>
                  <p>{data.characteristics.guests}</p>
                </div>
                <p className={styles['rent-detail__description']}>{data.description}</p>
                <div className={styles['rent-detail__service']}>
                  {data.services.map((service) => (
                    <div key={service.id} className={styles['rent-detail__service-item']}>
                      <Image src={service.icon} alt={service.title} width={24} height={24} />
                      <p>{service.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles['rent-detail__prices']}>
                <Button>Забронировать</Button>
                <Button variant="secondary">Задать вопрос</Button>

                <PriceSlider prices={data.prices} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles['rent-detail--pt']}>
        <div className="container">
          <div className={styles['rent-detail__similar']}>
            <h2 className={styles['rent-detail__title']}>{dataInfo.title}</h2>
            <div className={styles['rent-detail__characteristics']}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 3H21M21 3V9M21 3L14 10M9 21H3M3 21V15M3 21L10 14" stroke="#838A8D" />
              </svg>
              <p>{dataInfo.characteristics.area}</p>
              <hr />
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21M22 20.9999V18.9999C21.9993 18.1136 21.7044 17.2527 21.1614 16.5522C20.6184 15.8517 19.8581 15.3515 19 15.1299M16 3.12988C16.8604 3.35018 17.623 3.85058 18.1676 4.55219C18.7122 5.2538 19.0078 6.11671 19.0078 7.00488C19.0078 7.89305 18.7122 8.75596 18.1676 9.45757C17.623 10.1592 16.8604 10.6596 16 10.8799M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z"
                  stroke="#838A8D"
                />
              </svg>
              <p>{dataInfo.characteristics.guests}</p>
            </div>
            <p className={styles['rent-detail__description']}>{dataInfo.description}</p>
            <div className={styles['rent-detail__cards']}>
              {dataInfo.cards.map((card) => (
                <div key={card.id} className={styles['rent-detail__card']}>
                  <p className={styles['rent-detail__subtitle']}>{card.title}</p>
                  <div className={styles['rent-detail__service']}>
                    {card.services.map((service) => (
                      <div key={service.id} className={styles['rent-detail__service-item']}>
                        <Image src={service.icon} alt={service.title} width={24} height={24} />
                        <p>{service.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <PriceList items={PRICE_LIST || []} />

      <section className={styles['rent-slider']}>
        <div className="container">
          <h2 className={styles['rent-slider__title']}>Похожие номера</h2>
          <RoomSimilarSlider items={rooms.items} />
        </div>
      </section>

      <ConditionsSection />
    </>
  );
}
