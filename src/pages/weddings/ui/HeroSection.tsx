import styles from './HeroSection.module.scss';
import { WEDDINGS_IMAGES_DATA } from '../model';
import { Slider } from '@shared/ui/slider';
import { Button } from '@shared/ui';
import { Gallery } from '@widgets/GallerySection';
import { WEDDINGS_IMAGES_DATA_ALL } from '../model';

export function HeroSection() {


  return (
    <>
      <section className={styles.weddings}>
        <div className="container">
          <h2 className='title'>Свадьбы</h2>
          <div className={styles.content}>
            <div className={styles.content__left}>
              <div className={styles.card}>
                <h3 className={styles['card__title']}>Концепция мероприятий</h3>
                <p className={styles['card__text']}>Свадьба — пожалуй, одно из самых важных и запоминающихся событий в жизни каждого человека. Момент, когда соединяются два влюбленных сердца… Все молодожены хотят, чтобы их торжество было уникальным и неповторимым. Именно поэтому все большую популярность приобретают свадьбы на природе.</p>
                <p className={styles['card__text']}>Парк-отель «Васильевский» предлагает проведение роскошной свадьбы, которая запомнится Вам и Вашим гостям. Живописная природа, свежий воздух, пение птиц и безмятежная гладь озера — расположение парк-отеля делает его отличным местом для проведения выездной регистрации брака и создает особую, романтичную атмосферу праздника.</p>
                <p className={styles['card__text']}>Мы поможем сделать Ваш праздник именно таким, каким Вы хотите его видеть — тихим торжеством в узком кругу близких или роскошным, шумным и веселым праздником. Свадьба на природе — преимущественно летнее мероприятие. Однако мы проводим выездную регистрацию в любое время года.</p>

                <div className={styles['card__info']}>
                  <div>
                    <p className={styles['card__info_text']}>Свадебный банкет</p>
                    <p className={styles['card__info_subtext']}>Зал нашего ресторана готов вместить до 150 гостей. Вы можете сформировать индивидуальное меню свадебного банкета из блюд русской и европейской кухни. Ресторанный комплекс оснащен современной мультимедийной системой. Можете быть уверены, что звуковое сопровождение торжества будет на высшем уровне. Кроме того, видео- и проекционное оборудование позволит показать гостям трогательное слайд-шоу из фотографий молодоженов или love-story видео-ролик. В летнее время свадебное мероприятие Вы сможете провести в нашем летнем кафе. Открытие летнего кафе прошло 11 июля 2015 г.</p>
                  </div>
                </div>
                <p className={styles['card__text']}>Крытая площадка с возможностью рассадки до 250 человек, оснащена опускающимися роллетами от непогоды. Идеальное место для проведения свадебного банкета, корпоративного мероприятия, выставки или конференции на свежем воздухе.</p>
              </div>

              <div className={styles.card}>
                <h3 className={styles['card__title']}>Специальное предложение для молодоженов</h3>
                <p className={styles['card__text']}>Свадьба на природе имеет ряд неоспоримых преимуществ, таких как независимость от времени и места, простор для полета фантазии декораторов. Арка, украшенная цветами, шатры, свечи, музыка… Все это подчеркнет красоту и романтику момента вступления в брак.</p>
                <p className={styles['card__subtitle']}>Специально для новобрачных мы создали свадебный пакет услуг, в который входит:</p>
                <p className={styles['card__subtitle']}>При заказе свадебного банкета от 100 000 рублей.</p>

                <div className={styles['card__list']}>
                  <ul>
                    <li className="card__list_item">Размещение в номере «Стандарт» в срубовом доме</li>
                    <li className="card__list_item">Завтрак в номер (по запросу).</li>
                    <li className="card__list_item">Фирменные банные халаты и тапочки.</li>
                    <li className="card__list_item">Поздний выезд в 18:00 для новобрачных.</li>
                    <li className="card__list_item">Предоставление места для выездной регистрации (без мебели)</li>
                  </ul>
                </div>

                <p className={styles['card__subtitle']}>Проведите незабываемую брачную ночь в роскошных апартаментах Парк-отеля Васильевский!</p>
                <p className={styles['card__subtitle']}>Пусть Ваша свадьба станет самой красивой, торжественной и романтичной!</p>

              </div>

            </div>

            <div className={styles.content__right}>
              <Slider images={WEDDINGS_IMAGES_DATA} />
              <Button variant='primary' href='#' className={styles.button} >Забронировать мероприятие</Button>
            </div>

          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className={'title'}>Фотогалерея</h2>
          <Gallery images={WEDDINGS_IMAGES_DATA_ALL} />
        </div>
      </section>

    </>
  );
}
