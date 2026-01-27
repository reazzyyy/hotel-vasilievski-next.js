import { getRooms } from '@/shared/api/bitrix/rooms';
import { RoomsSection } from './RoomsSection';
import { ROOM_CARDS_SM } from '@entities/room/model';
import { cookies } from 'next/headers';

export async function getIsTouchDevice() {
  const cookieStore = await cookies();
  const isTouchDevice = cookieStore.get('isTouchDevice');
  return isTouchDevice ? isTouchDevice.value === 'true' : false;
}

export async function RoomsSectionServer() {
  const isTouchDevice = (await cookies()).get('isMobile')?.value === 'true';
  const ROOMS = await getRooms();

  // Если данные из API есть — используем их, иначе fallback на моковые данные
  // const ROOMS_DATA = ROOMS.length > 0 ? ROOMS : ROOM_CARDS_SM;


  return <RoomsSection rooms={ROOMS} isTouchDevice={isTouchDevice} />;
}
