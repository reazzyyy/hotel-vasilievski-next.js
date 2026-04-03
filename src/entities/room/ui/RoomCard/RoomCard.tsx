import Image from 'next/image';
import styles from './RoomCard.module.scss';
import Button from '@shared/ui/button';
import { RoomSlider } from '../RoomSlider';
import type { Room } from '@shared/api/bitrix/rooms';
import { memo } from 'react';

export const RoomCard = memo(function RoomCard(props: Room & { isTouchDevice?: boolean; isMobile?: boolean; }) {
  return (
    <div className={styles.room}>
      <RoomSlider images={props.images} id={props.booking_id} isTouchDevice={props.isTouchDevice} />
      <div className={styles['description-container']}>
        <h3>{props.name}</h3>
        <p>{props.description}</p>

        <div className={styles.characteristics}>
          {props.characteristics?.map((char, index) => (
            <div key={index} className={styles.characteristic}>
              <Image src={process.env.NEXT_PUBLIC_SITE_BASE_URL + char.icon} alt={char.title} width={20} height={20} />
              <span className={styles['characteristic-title']}>{char.title}</span>
            </div>
          ))}
        </div>
        <div className={styles['price-container']}>
          {!props.isMobile ? (
            <>
              <Button link={`/booking?roomTypeId=${props.booking_id}`} variant="secondary">
                Забронировать
              </Button>
              <p className={styles.price}>{`от ${props.price}₽`}</p>
            </>
          ) : (
            <Button className={styles['price-button']} link={`/booking?roomTypeId=${props.booking_id}`} variant="secondary">
              Забронировать <p className={styles.price}>{`от ${props.price}₽`}</p>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
});
