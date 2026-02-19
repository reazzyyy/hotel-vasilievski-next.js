import { getRooms } from '@/shared/api/bitrix/rooms';
import { RoomsSection } from './RoomsSection';
import { cookies } from 'next/headers';

export async function getIsTouchDevice() {
  const cookieStore = await cookies();
  const isTouchDevice = cookieStore.get('isTouchDevice');
  return isTouchDevice ? isTouchDevice.value === 'true' : false;
}

export async function RoomsSectionServer() {
  const isTouchDevice = (await cookies()).get('isMobile')?.value === 'true';

  const ROOMS = await getRooms();
  console.log(ROOMS);

  return <RoomsSection {...ROOMS} isTouchDevice={isTouchDevice} />;
}
