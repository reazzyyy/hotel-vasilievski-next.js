import styles from './page.module.scss';
import Image from 'next/image';
import clsx from 'clsx';
import { Map } from '@widgets/Map';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { CopyItem } from './ui/CopyItem/CopyItem';
import { cookies } from 'next/headers';

export default async function ContactsPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Контакты',
    href: '/contacts',
  }];
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles.contacts}>
        <h1>Контакты</h1>
        <div className={clsx('container', styles.contacts__container)}>
          <div className={styles.contacts__content}>
            <h3>Мы всегда рады нашим гостям!</h3>
            <div className={styles.contacts__block}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/location.svg'} alt='location' width={24} height={24} /> Расположение</p>
              </div>
              <CopyItem className={'copy__item-location'} text='Самарская обл., Безенчукский р-н, северо-западнее села Владимировка' />

            </div>
            <div className={styles.contacts__block}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/check.svg'} alt='location' width={24} height={24} /> Отдел бронирования</p>
                <span className={styles['contacts__block-text']}>(круглосуточно)</span>
              </div>
              <div className={styles['contacts__block-item']}>
                {!isMobile ? (
                  <>
                    <CopyItem text="+7 (846) 231-46-75" link="tel:+7 (846) 231-46-75" />
                    <CopyItem text="+7 (846) 922-67-37" link="tel:+7 (846) 922-67-37" />
                    <CopyItem text="+7 (846) 312-66-77" link="tel:+7 (846) 312-66-77" />
                  </>
                ) : (
                  <>
                    <a className={styles['contacts__block-text']} href="tel:+7 (846) 231-46-75" >+7 (846) 231-46-75
                      <div className={styles['contacts__block-icon']}><Image src={'/_static/phone.svg'} alt='phone' width={24} height={24} /></div></a>
                    <a className={styles['contacts__block-text']} href="tel:+7 (846) 922-67-37" >+7 (846) 922-67-37 <div className={styles['contacts__block-icon']}><Image src={'/_static/phone.svg'} alt='phone' width={24} height={24} /></div></a>
                    <a className={styles['contacts__block-text']} href="tel:+7 (846) 312-66-77" >+7 (846) 312-66-77 <div className={styles['contacts__block-icon']}><Image src={'/_static/phone.svg'} alt='phone' width={24} height={24} /></div></a>
                  </>
                )}

              </div>
            </div>

            <div className={clsx(styles.contacts__block, styles['contacts__block-restaurant'])}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/soup.svg'} alt='location' width={24} height={24} /> Ресторан</p>
              </div>
              {!isMobile ? (
                <CopyItem text="+7 (846) 231-46-75" link="tel:+7 (846) 231-46-75" />
              ) : (
                <a className={styles['contacts__block-text']} href="tel:+7 (846) 231-46-75" >+7 (846) 231-46-75 <div className={styles['contacts__block-icon']}><Image src={'/_static/phone.svg'} alt='phone' width={24} height={24} /></div></a>
              )}

            </div>

            <div className={clsx(styles.contacts__block, styles['contacts__block-mail'])}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/mail.svg'} alt='location' width={24} height={24} /> Почта</p>
              </div>
              <div className={styles['contacts__block-item']}>
                <CopyItem text="info.vasilevsky@gmail.com" link="mailto:info.vasilevsky@gmail.com" />

                <CopyItem text="vasilevsky.fo@yandex.ru" link="mailto:vasilevsky.fo@yandex.ru" />


              </div>
            </div>

            <div className={clsx(styles.contacts__block, styles['contacts__block-social'])}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/earth.svg'} alt='location' width={24} height={24} /> Соцсети</p>
              </div>
              <a href="https://vk.com/vasilevskyparkhotel" target="_blank" rel="noopener noreferrer" className={styles['contacts__block-text']}>
                <Image src={'/_static/vk-blue.svg'} alt='Иконка ВКонтакте' width={24} height={24} />
                Перейти
                <Image src={'/_static/arrow-right-blue.svg'} alt='Иконка стрелки' width={24} height={24} />
              </a>
            </div>

            <div className={clsx(styles.contacts__block, styles['contacts__block-certificates'])}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/scroll.svg'} alt='location' width={24} height={24} /> Cертификаты</p>
              </div>
              <a href='/_static/sertificate.pdf' target="_blank" rel="noopener noreferrer" className={styles['contacts__block-text']}>
                Показать
                <Image src={'/_static/arrow-right-blue.svg'} alt='Иконка стрелки' width={24} height={24} />
              </a>
            </div>

            <div className={clsx(styles.contacts__block, styles['contacts__block-description'])}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/arrow-left-right.svg'} alt='location' width={24} height={24} /> Описание проезда</p>
                <span className={styles['contacts__block-text']}>На машине со стороны Самары</span>
              </div>
              <div className={styles['contacts__block-item']}>
                <ul className={styles['contacts__block-list']}>
                  <li className={styles['contacts__block-list__item']}>По трассе Р226 на кольце перед въездом в г. Чапаевск - поворот налево на Волгоград</li>
                  <li className={styles['contacts__block-list__item']}>По трассе на Волгоград до поворота на &quot;Звезду&quot; (ранее &quot;Покровка&quot;)</li>
                  <li className={styles['contacts__block-list__item']}>Далее проезд через ж/д, путь по главной дороге через населенные пункты Покровка, Звезда, Сретенка, Толстовка, Купино, Екатериновка, Владимировка</li>
                  <li className={styles['contacts__block-list__item']}>Владимировка - село, находящееся на правом берегу реки Сухой Коваш, напротив села Губкино</li>
                </ul>
              </div>
            </div>

            <div className={clsx(styles.contacts__block, styles['contacts__block-coordinates'])}>
              <div className={styles['contacts__block-item']}>
                <p className={styles['contacts__block-title']}><Image src={'/_static/navigation.svg'} alt='location' width={24} height={24} /> Координаты для навигатора</p>
              </div>
              <div className={styles['contacts__block-item']}>
                <ul className={styles['contacts__block-list']}>
                  <li className={styles['contacts__block-list__item']}>
                    <p>Съезд с дороги (поворот в парк-отель)</p>
                    <CopyItem text="N&nbsp;53&nbsp;08.011&quot; E&nbsp;49&nbsp;18.330&quot;" />
                  </li>
                  <li className={styles['contacts__block-list__item']}>
                    <p>КПП</p>
                    <CopyItem text="N&nbsp;53&nbsp;08.107&quot; E&nbsp;49&nbsp;18.243&quot;" />
                  </li>
                </ul>
              </div>
            </div>

          </div>
          <Map />
        </div>
      </section >

    </>
  );
}
