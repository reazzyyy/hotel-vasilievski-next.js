import styles from './RoomTabs.module.scss';
import clsx from 'clsx';
import { ROOM_TABS } from './type';

export function RoomTabs({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  return (
    <ul className={styles['rooms-tabs']}>
      {ROOM_TABS.map((tab) => (
        <li
          key={tab.id}
          className={clsx(styles['rooms__tab'], activeTab === tab.title && styles['rooms__tab_active'])}
          onClick={() => {
            onTabChange(tab.title);
          }}
        >
          {tab.description}
        </li>
      ))}
    </ul>
  );
}
