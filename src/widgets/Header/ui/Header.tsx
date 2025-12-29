import { getMenu } from '@/shared/api/bitrix/menu/api';
import { HeaderDesktop } from './HeaderDesktop/HeaderDesktop';
import { HeaderLaptop } from './HeaderLaptop/HeaderLaptop';
import { HeaderTablet } from './HeaderTablet/HeaderTablet';
import { HeaderMobile } from './HeaderMobile/HeaderMobile';
import styles from './Header.module.scss';

export async function Header() {
  const menu = await getMenu();

  return (
    <>
      <div className={styles.desktop}>
        <HeaderDesktop menu={menu} />
      </div>
      <div className={styles.laptop}>
        <HeaderLaptop menu={menu} />
      </div>
      <div className={styles.tablet}>
        <HeaderTablet menu={menu} />
      </div>
      <div className={styles.mobile}>
        <HeaderMobile menu={menu} />
      </div>
    </>
  );
}
