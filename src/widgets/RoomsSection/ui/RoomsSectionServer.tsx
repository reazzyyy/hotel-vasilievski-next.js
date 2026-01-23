import { getBitrixRooms } from '@/shared/api/bitrix';
import { mapBitrixRoomsToCards } from '@entities/room/lib';
import { RoomsSection } from './RoomsSection';
import { ROOM_CARDS_SM } from '@entities/room/model';

export async function RoomsSectionServer() {
  const bitrixRooms = await getBitrixRooms();

  // Если данные из API есть — используем их, иначе fallback на моковые данные
  const rooms = bitrixRooms.length > 0 ? mapBitrixRoomsToCards(bitrixRooms) : ROOM_CARDS_SM;

  return <RoomsSection rooms={rooms} />;
}
