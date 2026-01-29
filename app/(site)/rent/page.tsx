import { RoomCard } from '@entities/room/ui/RoomCard/RoomCard';
import { getRooms } from '@shared/api/bitrix/rooms';

export default async function RentPage() {
  const rooms = await getRooms();

  return (
    <>
      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>
      {rooms.map((room) => (
        <RoomCard key={room.id} {...room} />
      ))}
    </>
  );
}
