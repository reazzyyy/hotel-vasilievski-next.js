import type { RoomCardProps } from '@entities/room/model';
import { RoomCard } from '@entities/room/ui/RoomCard/RoomCard';
import { ROOM_CARDS_ALL } from '@entities/room/model';

export default function RentPage() {
  return (
    <>
      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>
      {ROOM_CARDS_ALL.map((roomCard: RoomCardProps) => (
        <RoomCard key={roomCard.id} {...roomCard} />
      ))}
    </>
  );
}
