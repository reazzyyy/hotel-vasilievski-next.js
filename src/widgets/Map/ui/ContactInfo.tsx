import styles from './ContactInfo.module.scss';
import clsx from 'clsx';
import Image from 'next/image';

export function ContactInfo() {
  return (
    <div className={styles.contact__info}>
      <h3 className={styles.contact__title}>Контакты</h3>
      <div className={styles.contact__item}>
        <div className={styles.contact__icon}>
          <Image src={'/_static/location.svg'} alt="location" width={24} height={24} />
        </div>
        <span className={styles.contact__text}>Самарская обл., Безенчукский р-н, северо-западнее села Владимировка</span>
      </div>

      <div className={styles.contact__item}>
        <div className={styles.contact__icon}>
          <Image src={'/_static/phone.svg'} alt="phone" width={24} height={24} />
        </div>
        <a href="tel:+7 (846) 922-67-37" className={styles.contact__text}>
          +7 (846) 922-67-37
        </a>
      </div>

      <div className={styles.contact__item}>
        <div className={styles.contact__icon}>
          <Image src={'/_static/mail.svg'} alt="email" width={24} height={24} />
        </div>
        <a href="mailto:info.vasilevsky@gmail.com" className={styles.contact__text}>
          info.vasilevsky@gmail.com
        </a>
      </div>

      <div className={clsx(styles.contact__item, styles.vk)}>
        <div className={styles.contact__icon}>
          <Image src={'/_static/vk-blue.svg'} alt="vk" width={24} height={24} />
        </div>
        <a href="https://vk.com/vasilevskyparkhotel" target="_blank" rel="noopener noreferrer" className={styles.contact__text}>
          Перейти
          <Image src={'/_static/arrow-right-blue.svg'} alt="arrow-right" width={24} height={24} />
        </a>
      </div>
    </div>
  );
}
