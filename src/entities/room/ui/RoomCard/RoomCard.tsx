import Image from 'next/image';
import styles from './RoomCard.module.scss';
import { Button } from '@shared/ui/button/Button';
import { v4 as uuidv4 } from 'uuid';
import { RoomSlider } from '../RoomSlider/RoomSlider';

type RoomCardProps = {
  id: string;
  title: string;
  description: string;
  characteristics: { icon: string; title: string }[];
  images: string[];
  price: string;
};
const roomCard: RoomCardProps = {
  id: '1',
  title: 'Стандарт',
  description: 'Уютный однокомнатный номер в двухэтажном срубовом доме',
  characteristics: [
    { icon: '/square.svg', title: '100 м²' },
    { icon: '/persons.svg', title: '2 спальни' },
  ],
  images: ['/room.png', '/room1.png', '/room2.png', '/room1.png'],
  price: 'от 100₽',
};

export function RoomCard() {
  return (
    <div className={styles.room}>
      <RoomSlider images={roomCard.images} />
      <div className={styles.descriptionContainer}>
        <h3>{roomCard.title}</h3>
        <p>{roomCard.description}</p>

        <div className={styles.characteristics}>
          {roomCard.characteristics.map((characteristic) => (
            <div key={uuidv4()} className={styles.characteristic}>
              <Image src={characteristic.icon} alt={characteristic.title} width={20} height={20} />
              <span>{characteristic.title}</span>
            </div>
          ))}
        </div>
        <div className={styles.priceContainer}>
          <Button link="/room/1" variant="secondary">
            Забронировать
          </Button>
          <p>{roomCard.price}</p>
        </div>
      </div>
    </div>
  );
}
