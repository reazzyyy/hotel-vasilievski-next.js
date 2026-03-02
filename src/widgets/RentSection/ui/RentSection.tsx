import { getRooms } from '@shared/api/bitrix/rooms'; 
import { RoomCard } from '@entities/room/ui/RoomCard';
import styles from './RentSection.module.scss';

export async function RentSection() {
  const { items } = await getRooms(); 

  return (
    <section className={styles.rent}>
      <div className="container">
        <div className={styles['rent-container']}>
          {items.map(room => (
            <div key={room.id} className={styles['rent-card']}>
              <RoomCard {...room} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
