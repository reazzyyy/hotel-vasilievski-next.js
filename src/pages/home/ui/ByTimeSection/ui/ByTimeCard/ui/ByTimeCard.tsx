import Image from 'next/image';
import styles from './ByTimeCard.module.scss';
import Button from '@shared/ui/button';
import type { ByTimeProps } from '../model';

export function ByTimeCard(props: ByTimeProps) {
  return (
    <div className={styles['by-time-card']}>
      <div className={styles['by-time-card-left']}>
        {props.category.map((category, index) => (
          <div key={index} className={styles.category}>
            <Image src={category.icon} alt={category.title} width={36} height={36} />
            <h3 className={styles.category__title}>{category.title}</h3>
          </div>
        ))}

        <div>
          <div className={styles.info}>
            {props.characteristics.map((characteristic, index) => (
              <div key={index} className={styles.characteristic}>
                <Image src={characteristic.icon} alt={characteristic.title} width={24} height={24} />
                <span className={styles.characteristic__text}>{characteristic.title}</span>
              </div>
            ))}
          </div>

          <p className={styles.description}>{props.description}</p>

          <div className={styles.buttons}>
            {props.links.map((link, index) => (
              <Button key={index} link={link.link} variant={link.variant}>
                {link.text}
              </Button>
            ))}

          </div>
        </div>
      </div>
      <div className={styles['by-time-card-right']}>
        {props.images.map((item, idx) => (
          <div key={`${idx}`} className={styles['by-time-card-right__image']}>
            <Image
              key={`${idx}`}
              src={item}
              alt="Изображения досугов"
              // width={414}
              // height={496}
              fill={true}
              quality={100}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
