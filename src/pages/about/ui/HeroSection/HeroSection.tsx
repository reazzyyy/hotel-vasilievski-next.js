import Image from 'next/image';
import styles from './HeroSection.module.scss';

import { HeroSectionData } from '../../model/HeroSection/types';

export function HeroSection({ title, text, images,contentTitle }: HeroSectionData) {
  return (
    <section className={styles.about}>
      <div className="container">
        <h2 className='title'>{title}</h2>
        <div className={styles.content}>
          <div className={styles.text}>
            <h3 className={styles["content__title"]}>{contentTitle}</h3>
            {text.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className={styles.gallery}>
            <div className={styles.column}>
              {images.slice(0,3).map((img,i)=>(
                <div key={i} className={styles.item}>
                  <Image src={img.src} alt={img.alt ?? ''} fill/>
                </div>
              ))}
            </div>
            <div className={`${styles.column} ${styles.secondColumn}`}>
              {images.slice(3,6).map((img,i)=>(
                <div key={i} className={styles.item}>
                  <Image src={img.src} alt={img.alt ?? ''} fill/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
