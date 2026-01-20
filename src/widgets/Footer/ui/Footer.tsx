import styles from './Footer.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import locationIcon from '/public/_static/location.svg';
import mailIcon from '/public/_static/mail.svg';
import phoneIcon from '/public/_static/phone.svg';
import tgIcon from '/public/_static/tg.svg';
import vkIcon from '/public/_static/vk.svg';
import arrowRightIcon from '/public/_static/arrow-right.svg';
import vasilievskyIcon from '/public/_static/logo-grey.svg';
import relevantIcon from '/public/_static/relevant.svg';
import Button from '@shared/ui/button';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={'container'}>
        <div className={styles.grid}>
          <div className={styles.grid_item}>
            <h3 className={styles.title}>Об отеле</h3>
            <ul className={styles.items}>
              <li className={styles.items_text}>
                <Link href="#">О нас</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Галерея</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Отзывы</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Отзывы</Link>
              </li>
            </ul>
          </div>

          <div className={styles.grid_item}>
            <h3 className={styles.title}>Ресторанный комплекс</h3>
            <ul className={styles.items}>
              <li className={styles.items_text}>
                <Link href="#">О ресторане</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Мероприятия </Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Свадьбы</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Меню </Link>
              </li>
            </ul>
          </div>

          <div className={styles.grid_item}>
            <h3 className={styles.title}>Номера</h3>
            <ul className={styles.items}>
              <li className={styles.items_text}>
                <Link href="#">Сюит Вилла</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Сюит</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Люкс</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Комфорт</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Стандарт</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">ТК Стандарт</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">ТК Стандарт (большая комната)</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">ТК Джуниор Сюит двухкомнатный</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">ТК Джуниор Сюит однокомнатный</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">ТК Люкс</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">I категория «Комфорт» для людей с ограниченными возможностями</Link>
              </li>
            </ul>
          </div>

          <div className={styles.grid_item}>
            <h3 className={styles.title}>Досуг</h3>
            <ul className={styles.items}>
              <li className={styles.items_text}>
                <Link href="#">Варианты досуга</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Развлекательный комплекс</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Картинг</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Сигвей</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Спортивные площадки</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Спортинвентарь</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Зоопарк</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Летний пляж</Link>
              </li>
            </ul>
          </div>

          <div className={styles.grid_item}>
            <h3 className={styles.title}>Спа-центр</h3>
            <ul className={styles.items}>
              <li className={styles.items_text}>
                <Link href="#">О спа-центре</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Бассейн аква зоны</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">SPA-центр</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Термальная зона</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Сауна</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Тренажерный зал</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">СПА-программы</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Солярий</Link>
              </li>
            </ul>
          </div>

          <div className={styles.grid_item}>
            <h3 className={styles.title}>Прайс-лист</h3>
            <ul className={styles.items}>
              <li className={styles.items_text}>
                <Link href="#">Зимний отдых</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Летний отдых</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Vasilevsky Hotel&Spa</Link>
              </li>
              <li className={styles.items_text}>
                <Link href="#">Дополнительные услуги</Link>
              </li>
            </ul>
          </div>

          <div className={styles.grid_item}>
            <h3 className={styles.title}>Контакты</h3>
            <ul className={styles.special_link}>
              <li className={styles.items_text}>
                <Image src={locationIcon} alt="location image" width={24} height={24} />
                <span>Самарская обл., Безенчукский р-н, северо-западнее села Владимировка</span>
              </li>

              <li className={styles.items_text}>
                <Image src={phoneIcon} alt="phone image" width={24} height={24} />
                <a href="tel:+78469226737">+7 (846) 922-67-37</a>
              </li>

              <li className={styles.items_text}>
                <Image src={mailIcon} alt="mail image" width={24} height={24} />
                <a href="mailto:info.vasilevsky@gmail.com">info.vasilevsky@gmail.com</a>
              </li>

              <li className={styles.items_text}>
                <Image src={vkIcon} alt="vk image" width={24} height={24} />
                <Link href="https://vk.com/vasilevskyparkhotel">Перейти</Link>
                <Image src={arrowRightIcon} alt="vk image" className={styles.items_text__mr4} width={20} height={20} />
              </li>

              <li className={styles.items_text}>
                <Image src={tgIcon} alt="vk image" width={24} height={24} />
                <Link href="https://vk.com/vasilevskyparkhotel">Перейти</Link>
                <Image src={arrowRightIcon} className={styles.items_text__mr4} alt="vk image" width={20} height={20} />
              </li>
            </ul>
          </div>

          <div className={styles.grid_item}>
            <ul className={styles.special_link}>
              <li className={styles.items_text}>
                <Link className={styles.items_text__link} href="#">
                  Корпоративы
                </Link>
                <Image src={arrowRightIcon} alt="vk image" className={styles.items_text__mr12} width={20} height={20} />
              </li>

              <li className={styles.items_text}>
                <Link className={styles.items_text__link} href="#">
                  Новости
                </Link>
                <Image src={arrowRightIcon} alt="vk image" className={styles.items_text__mr12} width={20} height={20} />
              </li>

              <li className={styles.items_text}>
                <Link className={styles.items_text__link} href="#">
                  Акции
                </Link>
                <Image src={arrowRightIcon} alt="vk image" className={styles.items_text__mr12} width={20} height={20} />
              </li>
            </ul>
            <Button className={`${styles.button} ${styles['footer-button-w']}`} variant="tertiary">
              Забронировать проживание
            </Button>
          </div>
        </div>

        <hr className={styles.line}></hr>

        <div className={styles.bottom}>
          <p className={styles.bottom_text}>© 2025 Парк-отель &quot;Васильевский&quot;</p>
          <Image
            src={vasilievskyIcon}
            className={styles.bottom__order}
            alt="Васильевский парк отель - изображение"
          ></Image>
          <Link href="#">
            <p>Разработка и продвижение сайта</p>
            <Image src={relevantIcon} alt="Релевант - разработка и продвижения сайта"></Image>
          </Link>
        </div>
      </div>
    </footer>
  );
}
