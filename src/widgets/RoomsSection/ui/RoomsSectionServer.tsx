import { getBitrixRooms } from '@/shared/api/bitrix';
import { mapBitrixRoomsToCards } from '@entities/room/lib';
import { RoomsSection } from './RoomsSection';
import { ROOM_CARDS_SM } from '@entities/room/model';

export async function RoomsSectionServer() {
  console.log('[RoomsSectionServer] Запрос данных из Bitrix...');
  
  const bitrixRooms = await getBitrixRooms();
  
  console.log('[RoomsSectionServer] Получено из Bitrix:', bitrixRooms);
  console.log('[RoomsSectionServer] Количество:', bitrixRooms.length);

  // Если данные из API есть — используем их, иначе fallback на моковые данные
  const rooms = bitrixRooms.length > 0 ? mapBitrixRoomsToCards(bitrixRooms) : ROOM_CARDS_SM;
  
  console.log('[RoomsSectionServer] После маппинга rooms:', rooms);

  return <RoomsSection rooms={rooms} />;
}

