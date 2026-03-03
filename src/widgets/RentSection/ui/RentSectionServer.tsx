import { getRooms } from '@/shared/api/bitrix/rooms';
import { RentSection } from './RentSection';

export async function RentSectionServer() {
  const ROOMS = await getRooms();
  console.log('ROOMS from server:', ROOMS); 
  return <RentSection {...ROOMS} />;
}
