import styles from './Footer.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_DATA } from '../model/types';
import vasilievskyIcon from '/public/_static/logo-grey.svg';
import relevantIcon from '/public/_static/relevant.svg';
import Button from '@shared/ui/button';

export function Footer() {
  const blocks = FOOTER_DATA.sections.filter(section => section.blockLinks);
  const specialLinks = FOOTER_DATA.sections.filter(section => !section.blockLinks);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles['footer-grid']}>
          {blocks.map(section => (
            <div key={section.id} className={styles['footer-grid__group']}>

              <a href={section.titleHref} className={styles['footer-grid__title']}>{section.title}</a>
          

              {section.blockLinks && (
                <ul
                  className={
                    section.title === 'Контакты'
                      ? styles['footer-grid__special']
                      : styles['footer-grid__items']
                  }
                >
                  {section.blockLinks.map(item => (
                    <li key={item.id} className={styles['footer-grid__item']}>
                      {item.icon && (
                        <Image
                          src={item.icon}
                          alt=""
                          width={24}
                          height={24}
                        />
                      )}

                        {item.href ? (
                          <Link href={item.href} className={styles['footer-grid__link']}>
                            {item.text}
                          </Link>
                        ) : (
                          <span>{item.text}</span>
                        )}

                      {item.prevIcon && (
                        <Image
                          src={item.prevIcon}
                          alt=""
                          width={20}
                          height={20}
                          className={styles['footer-grid__icon_mr4']}
                        />
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {specialLinks.length > 0 && (
            <div className={styles['footer-grid__group']}>
              <div className={styles['footer-grid__group--wrap']}>
                {specialLinks.map(section => (
                  <Link
                    key={section.id}
                    href={section.titleHref ?? '#'}
                    className={styles['footer-grid__link']}
                  >
                    {section.title}
                    {section.titleIcon && (
                      <Image
                        src={section.titleIcon}
                        alt=""
                        width={20}
                        height={20}
                        className={styles['footer-grid__icon_mr12']}
                      />
                    )}
                  </Link>
                ))}
              </div>

              <Button
                className={`${styles.footer__button} ${styles['footer-grid__button_fw']}`}
                variant="tertiary"
              >
                Забронировать проживание
              </Button>
            </div>
          )}
        </div>

        <hr className={styles['footer-line']} />

        <div className={styles['footer-bottom']}>
          <p className={styles['footer-bottom__text']}>
            © 2025 Парк-отель &quot;Васильевский&quot;
          </p>

          <Image
            src={vasilievskyIcon}
            className={styles['footer-bottom__icon']}
            alt="Васильевский парк отель"
          />

          <Link href="https://relevant.ru" className={styles['footer-bottom__link']}>
            <p>Разработка и продвижение сайта</p>
            <Image src={relevantIcon} alt="Relevant" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
