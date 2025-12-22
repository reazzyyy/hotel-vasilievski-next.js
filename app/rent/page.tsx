import { Button } from '@shared/ui/button/Button';
import Link from 'next/link';
import Image from 'next/image';
import Globe from '/public/globe.svg';
import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';
import type { RoomCardProps } from '@entities/room/ui/RoomCard/type';
import { RoomCard } from '@entities/room/ui/RoomCard/RoomCard';
import { ROOM_CARDS_ALL } from '@entities/room/ui/RoomCard/type';

export default function RentPage() {
  return (
    <>
      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>
      {ROOM_CARDS_ALL.map((roomCard) => (
        <RoomCard key={roomCard.id} {...roomCard} />
      ))}
    </>
  );
}
