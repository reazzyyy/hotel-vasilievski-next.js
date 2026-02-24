import styles from './Footer.module.scss';
import Image from 'next/image';
import Link from 'next/link';
// import { FOOTER_DATA } from '../model/types';
import vasilievskyIcon from '/public/_static/logo-grey.svg';
import relevantIcon from '/public/_static/relevant.svg';
import Button from '@shared/ui/button';
import { getFooter } from '@shared/api/bitrix/footer';


export async function Footer() {

  const FOOTER_DATA = await getFooter();

  const blocks = FOOTER_DATA?.filter(block => block.blockLinks);
  const specialLinks = FOOTER_DATA?.filter(block => !block.blockLinks);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles['footer-grid']}>
          {blocks?.map(block => (
            <div key={block.id} className={styles['footer-grid__group']}>

              <a href={block.href} className={styles['footer-grid__title']}>{block.text}</a>


              {block.blockLinks && (
                <ul
                  className={
                    block.text === 'Контакты'
                      ? styles['footer-grid__special']
                      : styles['footer-grid__items']
                  }
                >
                  {block.blockLinks.map(item => (
                    <li key={item.id || Math.random()} className={styles['footer-grid__item']}>
                      {item.icon && (
                        <Image
                          src={String(item.icon)}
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

          {specialLinks?.[0] && (
            <div className={styles['footer-grid__group']}>
              <div className={styles['footer-grid__group--wrap']}>
                {specialLinks?.map(block => (
                  <Link
                    key={block.id}
                    href={block.href ?? 'javascript:void(0)'}
                    className={styles['footer-grid__link']}
                  >
                    {block.text}
                    {block.icon && (
                      <Image
                        src={block.icon}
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
                link='/booking'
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
            <p>Разработка и продвижение сайта &mdash;</p>
            <Image src={relevantIcon} alt="Relevant" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
