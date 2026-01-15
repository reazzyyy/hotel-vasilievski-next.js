import styles from './ContactInfo.module.scss';
import clsx from 'clsx';
import Image from 'next/image';

export function ContactInfo() {
  return (
    <div className={styles.contactInfo}>
      <h3 className={styles.title}>Контакты</h3>
      <div className={styles.item}>
        <div className={styles.icon}>
          <Image src={'/_static/location.svg'} alt="location" width={24} height={24} />
        </div>
        <span className={styles.text}>Самарская обл., Безенчукский р-н, северо-западнее села Владимировка</span>
      </div>

      <div className={styles.item}>
        <div className={styles.icon}>
          <Image src={'/_static/phone.svg'} alt="phone" width={24} height={24} />
        </div>
        <a href="tel:+7 (846) 922-67-37" className={styles.text}>
          +7 (846) 922-67-37
        </a>
      </div>

      <div className={styles.item}>
        <div className={styles.icon}>
          <Image src={'/_static/mail.svg'} alt="email" width={24} height={24} />
        </div>
        <a href="mailto:info.vasilevsky@gmail.com" className={styles.text}>
          info.vasilevsky@gmail.com
        </a>
      </div>

      <div className={clsx(styles.item, styles.vk)}>
        <div className={styles.icon}>
          <Image src={'/_static/vk-blue.svg'} alt="vk" width={24} height={24} />
        </div>
        <a href="https://vk.com/example" target="_blank" rel="noopener noreferrer" className={styles.text}>
          Перейти
          <Image src={'/_static/arrow-right-blue.svg'} alt="arrow-right" width={24} height={24} />
        </a>
      </div>
    </div>
  );
}
