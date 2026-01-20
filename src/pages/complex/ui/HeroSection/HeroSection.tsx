import Image from 'next/image';
import styles from './HeroSection.module.scss';
import { Button } from '@shared/ui';
import type { HeroSectionData } from '../../model';
import Link from 'next/link';

export function HeroSection({ title, contentTitle, text, info, images }: HeroSectionData) {
  return (
    <section className={styles.complex}>
      <div className="container">
        <h2 className={styles.complex__title}>{title}</h2>
        <div className={styles.content}>
          <div className={styles.buttons}>
            <Link href="/events">
              <Button variant="icon-white">
                <div>
                  <Image src="/_static/complex/party.svg" alt="Иконка развлечений" width={36} height={36} />
                  Мероприятия
                </div>
                <Image src="/_static/complex/right.svg" alt="Стрелка вправо" width={6} height={12} />
              </Button>
            </Link>
            <Link href="/weddings">
              <Button variant="icon-white">
                <div>
                  <Image src="/_static/complex/diamond.svg" alt="Иконка кольца" width={36} height={36} />
                  Свадьбы
                </div>
                <Image src="/_static/complex/right.svg" alt="Стрелка вправо" width={6} height={12} />
              </Button>
            </Link>
          </div>

          <div className={styles.card}>
            <div className={styles['card__wrapper']}>
              <h3 className={styles['card__title']}>{contentTitle}</h3>
              <p className={styles['card__info']}>{text}</p>
              <ul>
                {info.map((item) => (
                  <li key={item.id}>
                    <Image width={24} height={24} src={item.image} alt={item.alt ? item.alt : ''}></Image>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
              <Button variant="primary" href="/menu">
                Смотреть меню ресторана
              </Button>
            </div>

            <div className={styles['card__gallery']}>
              {images.map((image) => (
                <Image width={563} height={482} key={image.id} src={image.src} alt={image.alt ? image.alt : ''} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
