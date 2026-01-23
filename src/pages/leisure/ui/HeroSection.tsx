import styles from './HeroSection.module.scss';
import { Slider } from '@shared/ui/slider';
import { LEISURE_IMAGES_DATA } from '../model';
import { Button } from '@shared/ui';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className={styles.leisure}>
      <div className="container">
        <h1 className={`title ${styles['leisure__title']}`}>Досуг</h1>
        <div className={styles.content}>
          <div className={styles.content__group}>
          <div className={styles.card}>
            <h3>Загородный отдых в парк-отеле «Васильевский».</h3>
            <p>Прекрасным местом для комфортабельного загородного отдыха по праву можно назвать парк-отель «Васильевский». Данный загородный комплекс раскинулся на площади в 30 Га в северо-западной части Безенчукского района Самарской области неподалеку от роскошного озера Махорино.
            </p>
            <p>Здесь можно отдохнуть с компанией друзей, с близкими людьми, отметить день рожденье или юбилей, сыграть свадьбу или просто провести бизнес-встречу. Каждый гость, пребывая в парке-отеле «Васильевский» будет себя чувствовать комфортно и уютно.</p>
          </div>


          <div className={styles.card}>
            <div className={styles['card__top']}>
              <h3>Составляющие отдыха</h3>
              <p>На территории отеля расположены</p>
                <ul className={styles.list}>
                    <li className={styles['list__item']}>
                      <Image src={'/_static/leisure/volleyball.svg'} alt={'Иконка мяча'} width={36} height={36}></Image>
                      <p className={styles['list__item_text']}>Внутренний корпоративный ивент (тимбилдинг), нацеленный на укрепление командного духа, корпоративной культуры и лояльности сотрудников</p>
                    </li>
                    <li className={styles['list__item']}>
                      <Image src={'/_static/leisure/house.svg'} alt={'Иконка дома'} width={36} height={36}></Image>
                      <p className={styles['list__item_text']}>срубовые дома различного класса</p>
                    </li>
                    <li className={styles['list__item']}>
                      <Image src={'/_static/leisure/utensils-crossed.svg'} alt={'Иконка еды'} width={36} height={36}></Image>
                      <p className={styles['list__item_text']}>ресторанный комплекс</p>
                    </li>
                    <li className={styles['list__item']}>
                      <Image src={'/_static/leisure/fish.svg'} alt={'Иконка рыбы'} width={36} height={36}></Image>
                      <p className={styles['list__item_text']}>благоустроенная зона для загара, а также с зоной рыбалки</p>
                    </li>
                    <li className={styles['list__item']}>
                      <Image src={'/_static/leisure/square-parking.svg'} alt={'Иконка сотрудника'} width={36} height={36}></Image>
                      <p className={styles['list__item_text']}>охраняемая автомобильная стоянка</p>
                    </li>
                </ul>
            </div>

            <div className={styles['card__middle']}>
              <p>На сегодня отель может предложить 50 номеров различной категории</p>
                <div className={styles.grid}>
                    <div>
                      <span>4</span>
                      <p>номера категории «Сюит»</p>
                    </div>

                    <div>
                      <span>20</span>
                      <p>Номера I категории «Стандарт»</p>
                    </div>

                    <div>
                      <span>4</span>
                      <p>Номера I категории «Комфорт»</p>
                      <p className='grid__subtext'>предназначены для людей с ограниченными возможностями</p>
                    </div>

                    <div>
                      <span>10</span>
                      <p>номера категории «Люкс»</p>
                    </div>

                    <div>
                      <span>12</span>
                      <p>Номера I категории «Комфорт»</p>
                    </div>

                </div>
            </div>

            <div className={styles['card__bottom']}>
              <p>Дополнительные услуги</p>
              <ul>
                  <li className="card__list_item">Профессиональные праздники для топ-менеджмента</li>
                  <li className="card__list_item">Дилерские и дистрибьюторские вечеринки</li>
                  <li className="card__list_item">Для клиентов «VIP»</li>
                  <li className="card__list_item">Юбилеи и праздничные даты</li>
                  <li className="card__list_item">Дни рождения компании и новый год</li>
                  <li className="card__list_item">Ежеквартальные вечера</li>
                  <li className="card__list_item">Дни рождения руководства и сотрудников</li>
                  <li className="card__list_item">Special (открытие нового офиса или представительства, участие в спонсорских программах, завершение отчетного года и т.п.)</li>
                </ul>
            </div>
          </div>

          <div className={styles.card}>
            <h3>Цены</h3>
            <p>Стоимость загородного отдыха в парк-отеле «Васильевский» приятно удивит любого посетителя. Несмотря на роскошь, благотворную чистоту и развитую инфраструктуру данного комплекса, позволить себе отдых тут может любой человек. Цена за номер в гостинице колеблется от <span className='red'>3000 рублей до 29 000 рублей</span> (в зависимости от категории номера и дня недели).
            </p>
            <p>Забронировать номер в парк-отеле «Васильевский» можно по контактному номеру телефона, через <span className='blue'>web-ресурс</span> или с помощью туристического агентства. В данном заведении Вы всегда будете желанным гостем: отведаете вкусной пищи, сможете прекрасно отдохнуть и насладиться окружающей чарующей природой.</p>
          </div>

          </div>

          <div className={styles.gallery}>
            <Slider images={LEISURE_IMAGES_DATA}/>
          </div>
        </div>
      </div>
    </section>
  );
}
