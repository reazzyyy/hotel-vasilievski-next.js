import styles from './RestSection.module.scss';
import { Slider } from '@shared/ui/slider';
import { LEISURE_IMAGES_DATA } from '../model';
import Image from 'next/image';
import { ServiceCard } from '@shared/ui';
import { getLeisureCards } from '@shared/api/bitrix/leisure';
import Link from 'next/link';
import { cookies } from 'next/headers';


export async function RestSection() {
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';


  const LEISURE_CARDS_DATA = await getLeisureCards();

  return (
    <>
      <section className={styles['rest-cards']}>
        <div className='container'>
          <h1 className={`title ${styles['rest-cards__title']}`}>Досуг</h1>
          <div className={styles['rest-cards__group']}>
            {LEISURE_CARDS_DATA?.map(item => (
              <ServiceCard
                key={item.id}
                id={item.id}
                title={item.title}
                images={item.images}
                href={item.href}
                className={styles['rest-cards__item']}
                isMobile={isMobile}
              />
            ))}
          </div>
        </div>
      </section>



      <section className={styles.rest}>
        <div className="container">
          <div className={styles['rest__content']}>
            <div className={styles['rest__wrapper']}>
              <div className={styles['rest-card']}>
                <h3>Загородный отдых в парк-отеле «Васильевский».</h3>
                <p>Прекрасным местом для комфортабельного загородного отдыха по праву можно назвать Парк-Отель «Васильевский». Данный загородный комплекс раскинулся на площади в 30 Га в северо-западной части Безенчукского района Самарской области неподалеку от природного озера Махорино и берега реки Волга.
                </p>
                <p>Прекрасное место для семейного отдыха и отдыха компанией. Идеальная площадка для проведения бизнес-встреч, конференций и свадебных торжеств.</p>
              </div>
              <div className={styles['rest-card']}>
                <h3>Состовляющие отдыха</h3>
                <div className={styles['rest-card__wrapper']}>

                  <p className={styles['rest-card__subtitle']}>На территории отеля расположены</p>
                  <ul className={styles['rest-card__list']}>
                    <li className={styles['rest-card__item']}>
                      <Image src={'/_static/leisure/volleyball.svg'} alt={'Иконка мяча'} width={36} height={36}></Image>
                      <p className={styles['rest-card__text']}>три спортивные площадки с профессиональным покрытием для игры в волейбол, баскетбол, футбол и большой теннис</p>
                    </li>
                    <li className={styles['rest-card__item']}>
                      <Image src={'/_static/leisure/house.svg'} alt={'Иконка дома'} width={36} height={36}></Image>
                      <p className={styles['rest-card__text']}>срубовые дома различного класса</p>
                    </li>
                    <li className={styles['rest-card__item']}>
                      <Image src={'/_static/leisure/utensils-crossed.svg'} alt={'Иконка еды'} width={36} height={36}></Image>
                      <p className={styles['rest-card__text']}>ресторанный комплекс</p>
                    </li>
                    <li className={styles['rest-card__item']}>
                      <Image src={'/_static/leisure/fish.svg'} alt={'Иконка рыбы'} width={36} height={36}></Image>
                      <p className={styles['rest-card__text']}>благоустроенная зона для загара, а также с зоной рыбалки</p>
                    </li>
                    <li className={styles['rest-card__item']}>
                      <Image src={'/_static/leisure/square-parking.svg'} alt={'Иконка сотрудника'} width={36} height={36}></Image>
                      <p className={styles['rest-card__text']}>охраняемая автомобильная стоянка</p>
                    </li>
                    <li className={styles['rest-card__item']}>
                      <Image src={'/_static/leisure/bed-doublee.svg'} alt={'Иконка кровати'} width={36} height={36}></Image>
                      <p className={styles['rest-card__text']}>туристический корпус</p>
                    </li>
                  </ul>

                </div>
                <div className={styles['rest-card__wrapper']}>
                  <p className={styles['rest-card__subtitle']}>На сегодня отель может предложить 87 номеров различной категории</p>
                  <div className={styles['rest-card__wrapper_grid']}>
                    <div>
                      <span>2</span>
                      <p>Сюит «Вилла»</p>
                    </div>

                    <div>
                      <span>4</span>
                      <p>Дом Апартаменты</p>
                    </div>

                    <div>
                      <span>4</span>
                      <p>Номер «Комфорт»</p>
                      <small>предназначены для людей с ограниченными возможностями</small>
                    </div>

                    <div>
                      <span>10</span>
                      <p>«Люкс»</p>
                    </div>

                    <div>
                      <span>20</span>
                      <p>Номер «Стандарт Сруб»</p>
                    </div>
                    <div>
                      <span>12</span>
                      <p>Номер «Комфорт»</p>
                    </div>
                    <div>
                      <span>35</span>
                      <p>Номер в туристическом корпусе(ТК)</p>
                    </div>
                  </div>
                </div>
                <div className={styles['rest-card__wrapper']}>
                  <p className={styles['rest-card__subtitle']}>Дополнительные услуги</p>
                  <ul className={styles['rest-card__list_advantages']}>
                    <li className={styles['rest-card__item']}>Прокат летнего спортивного инвентаря</li>
                    <li className={styles['rest-card__item']}>Большой крытый бассейн 200м2</li>
                    <li className={styles['rest-card__item']}>Картинг-центр</li>
                    <li className={styles['rest-card__item']}>SPA-центр с подводным душем-массажем и кедровой бочкой</li>
                    <li className={styles['rest-card__item']}>Аренда мангала</li>
                    <li className={styles['rest-card__item']}>Услуги прачечной</li>
                    <li className={styles['rest-card__item']}>Прокат сигвея</li>
                    <li className={styles['rest-card__item']}>Комплексное видеонаблюдение и охрана территории</li>
                    <li className={styles['rest-card__item']}>Медпункт</li>
                    <li className={styles['rest-card__item']}>В зимнее время прокат коньков, санок и лыж для отдыха на озере Махорино</li>
                    <li className={styles['rest-card__item']}>Термальная зона: инфракрасная сауна, русско-финская, турецкая хаммам</li>
                  </ul>
                </div>
              </div>


              <div className={styles['rest-card']}>
                <h3>Цены</h3>
                <p>Стоимость загородного отдыха в парк-отеле «Васильевский» приятно удивит любого посетителя. Несмотря на роскошь, благотворную чистоту и развитую инфраструктуру данного комплекса, позволить себе отдых тут может любой человек. Цена за номер в гостинице колеблется от <span className={styles['card__price']}>7000 рублей до 47 000 рублей</span> (в зависимости от категории номера и дня недели).
                </p>
                <p>Забронировать номер в парк-отеле «Васильевский» можно по контактному номеру телефона, через <Link href='/booking' className={styles['card__link']}>web-ресурс</Link> или с помощью туристического агентства. В Парк-Отеле «Васильевский» Вы всегда будете желанным гостем: прекрасно отдохнете, получите заряд энергии и насладитесь окружающей природой</p>
              </div>
            </div>

            <div className={styles['rest__gallery']}>
              <Slider images={LEISURE_IMAGES_DATA} />
            </div>

          </div>

        </div>
      </section>

    </>
  );
}
