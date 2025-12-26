import Image from 'next/image';
import styles from './RoomCard.module.scss';
import { Button } from '@shared/ui/button/Button';
import { RoomSlider } from '../RoomSlider/RoomSlider';
import type { RoomCardProps } from '../../model';
import { memo } from 'react';

export const RoomCard = memo(function RoomCard(props: RoomCardProps) {
  return (
    <div className={styles.room}>
      <RoomSlider images={props.images} id={props.id} isTouchDevice={props.isTouchDevice} />
      <div className={styles['description-container']}>
        <h3>{props.title}</h3>
        <p>{props.description}</p>

        <div className={styles.characteristics}>
          {props.characteristics.map((characteristic, index) => (
            <div key={index} className={styles.characteristic}>
              <Image src={characteristic.icon} alt={characteristic.title} width={20} height={20} />
              <span className={styles['characteristic-title']}>{characteristic.title}</span>
            </div>
          ))}
        </div>
        <div className={styles['price-container']}>
          {!props.isMobile ? (
            <>
              <Button link={`/rent/${props.id}`} variant="secondary">
                Забронировать
              </Button>
              <p className={styles.price}>{props.price}</p>
            </>
          ) : (
            <Button className={styles['price-button']} link={`/rent/${props.id}`} variant="secondary">
              Забронировать <p className={styles.price}>{props.price}</p>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
});
