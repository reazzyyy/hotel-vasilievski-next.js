import styles from './Footer.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_DATA } from '../model/types';
import vasilievskyIcon from '/public/_static/logo-grey.svg';
import relevantIcon from '/public/_static/relevant.svg';
import Button from '@shared/ui/button';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles['footer-grid']}>
          {FOOTER_DATA.sections.map(section => (
            <div key={section.id} className={styles['footer-grid__group']}>

              {typeof section.title === 'string' && (
                <h3 className={styles['footer-grid__title']}>{section.title}</h3>
              )}

              {section.text && (
                <ul
                  className={
                    section.title === 'Контакты'
                      ? styles['footer-grid__special']
                      : styles['footer-grid__items']
                  }
                >
                  {section.text.map(item => (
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
                        item.href.startsWith('http') ||
                        item.href.startsWith('mailto') ||
                        item.href.startsWith('tel') ? (
                          <a href={item.href}>{item.text}</a>
                        ) : (
                          <Link href={item.href}>{item.text}</Link>
                        )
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

              {Array.isArray(section.title) && (
                <ul className={styles['footer-grid__special']}>
                  {section.title.map(link => (
                    <li key={link.id} className={styles['footer-grid__item']}>
                      <Link
                        href={link.href ?? '#'}
                        className={styles['footer-grid__link']}
                      >
                        {link.text}
                      </Link>
                      {link.icon && (
                        <Image
                          src={link.icon}
                          alt=""
                          width={20}
                          height={20}
                          className={styles['footer-grid__icon_mr12']}
                        />
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {section.id === '8' && (
                <Button
                  className={`${styles.footer__button} ${styles['footer-grid__button_fw']}`}
                  variant="tertiary"
                >
                  Забронировать проживание
                </Button>
              )}
            </div>
          ))}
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

          <Link href="#" className={styles['footer-bottom__link']}>
            <p>Разработка и продвижение сайта</p>
            <Image src={relevantIcon} alt="Relevant" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
