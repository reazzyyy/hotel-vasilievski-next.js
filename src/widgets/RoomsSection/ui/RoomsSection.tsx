import { RoomTabs } from '@features/RoomFilters/ui/RoomTabs/RoomTabs';
import { RoomCard } from '@entities/room/ui/RoomCard/RoomCard';
import styles from './RoomsSection.module.scss';
export function RoomsSection() {
  return (
    <section>
      <div className={'container'}>
        <h1>Rooms Section</h1>
        <RoomTabs />
        <RoomCard />
      </div>
    </section>
  );
}
