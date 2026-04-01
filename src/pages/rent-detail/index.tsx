import { Fragment } from 'react';
import Image from 'next/image';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { VerticalSlider } from '@shared/ui/VerticalSlider/VerticalSlider';
import { Button, ExpandableServices } from '@shared/ui';
import { PriceSlider } from '@shared/ui/PriceSlider/PriceSlider';
import { PriceList } from '@pages/price';
import { getPrice } from '@shared/api/bitrix/price';
import { ConditionsSection } from '@widgets/ConditionsSections/index';
import { getRooms } from '@shared/api/bitrix/rooms';
import { RoomSimilarSlider } from '@shared/ui/RoomSimilarSlider/RoomSimilarSlider';
import { CONDITIONS_SECTION } from '@/widgets/ConditionsSections/model';
import { RENT_DETAIL_DATA } from './model';
import styles from './page.module.scss';

type Props = { params: Promise<{ id: string; }>; };

export default async function RentDetailPage({ params }: Props) {
  const { id } = await params;

  const data = RENT_DETAIL_DATA;

  const breadcrumbs = [
    ...BREADCRUMBS_ITEMS,
    {
      label: 'Аренда коттеджей в Самарской области',
      href: '/rent',
    },
    {
      label: RENT_DETAIL_DATA?.title || '',
      href: `/rent/${id}`,
    },
  ];

  const images =
    RENT_DETAIL_DATA?.images?.map((image, index) => ({
      id: image.id || String(index),
      src: image.src,
      alt: image.alt || `Фотография ${index + 1} - ${RENT_DETAIL_DATA?.title}`,
    })) || [];

  const PRICE_LIST = await getPrice();

  const rooms = await getRooms();

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles['rent-detail']}>
        <div className="container">
          <div className={styles['rent-detail__gallery']}>
            <VerticalSlider images={images} />
            <div className={styles['rent-detail__relation']}>
              <div className={styles['rent-detail__wrapper']}>
                <h2 className={styles['rent-detail__title']}>{data.title}</h2>

                <div className={styles['rent-detail__characteristics']}>
                  {data.characteristics.map((characteristic, index) => (
                    <Fragment key={characteristic.char_title}>
                      <Image src={characteristic.icon} alt={characteristic.char_title} width={24} height={24} />
                      <p>{characteristic.char_title}</p>
                      {index < data.characteristics.length - 1 && <hr />}
                    </Fragment>
                  ))}
                </div>

                <p className={styles['rent-detail__description']}>{data.description}</p>
                <ExpandableServices services={data.services} visibleCount={11} />
              </div>

              <div className={styles['rent-detail__prices']}>
                <Button link={`/booking?roomTypeId=${id}`}>Забронировать</Button>
                <Button variant="secondary">Задать вопрос</Button>

                <PriceSlider prices={data.prices} />
              </div>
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

      <ConditionsSection {...CONDITIONS_SECTION} />
    </>
  );
}
