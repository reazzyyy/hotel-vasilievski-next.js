'use client';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Image from 'next/image';
import styles from './HeroSection.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import type { HeroSectionData } from '@pages/entertainments/model';
import { Button } from '@shared/ui';


export function HeroSection({ images }: HeroSectionData) {
  return (
    <section className={styles.entertainments}>
      <div className="container">
        <h2 className='title'>Мероприятия</h2>
        <div className={styles.content}>
          <div className={styles.content__left}>
            <div className={styles.card}>
              <h3 className={styles['card__title']}>Концепция мероприятий</h3>
              <p className={styles['card__text']}>Для того, чтобы организовать и повести корпоративную вечеринку следует продумать сценарий, произвести закупку продуктов и столовых приборов, пригласить тамаду, согласовать условия видео- и фотосъемки, обзвонить всех коллег, а также уделить должное внимание массе иных важных аспектов. Чтобы не «утонуть» в мелочах и не провалить запланированное корпоративное мероприятие, нужно свое пристальное внимание обратить на целый ряд сопутствующих проблем.
              </p>
              <p className={styles['card__subtitle']}>Все мероприятия подобного плана можно поделить на две большие группы</p>

              <div className={styles['card__info']}>
                <Image src={'/_static/entertainments/contact-round.svg'} alt={'Иконка сотрудника'} width={36} height={36}></Image>
                <div>
                  <h4 className={styles['card__info_text']}>Для сотрудников компании</h4>
                  <p className={styles['card__info_subtext']}>Внутренний корпоративный ивент (тимбилдинг), нацеленный на укрепление командного духа, корпоративной культуры и лояльности сотрудников</p>
                </div>
              </div>

              <div className={styles['card__info']}>
                <Image src={'/_static/entertainments/handshake.svg'} alt={'Иконка рукопожатия'} width={36} height={36}></Image>
                <div>
                  <p className={styles['card__info_text']}>Мероприятия для партнеров фирмы</p>
                  <p className={styles['card__info_subtext']}>Cобытие с насыщенной деловой программой, на которых подводят итоги, награждают лучших партнёров и строят совместные бизнес-перспективы.
                  </p>
                </div>
              </div>

            </div>

            <div className={styles.card}>
              <h3 className={styles['card__title']}>Виды корпоративных вечеринок</h3>
              <p className={styles['card__text']}>Парк-отель «Васильевский» предлагает каждому клиенту такие виды корпоративных мероприятий</p>
              <p className={styles['card__subtitle']}>Все мероприятия подобного плана можно поделить на две большие группы</p>

              <div className={styles['card__list']}>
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
              <h3 className={styles['card__title']}>Цены</h3>
              <p className={styles['card__text']}>Цены на проведение корпоративных вечеринок в парке-отеле «Васильевский» приятно удивят и обрадуют клиентов. Приятный отдых трудовому коллективу обеспечит современная инфраструктура, высокий сервис обслуживания, изысканные блюда и напитки из ресторана, а также возможность коллективно порыбачить, поиграть в пейнтбол или поохотиться на дикого зверя. Чистый воздух, уникальное лучезарное озеро на территории базы и свежий воздух помогут Вам забыть и отвлечься от повседневной рутинной работы и насладиться коллективным времяпровождением.
              </p>
              <p className={styles['card__text']}>В случае необходимости, руководство парк-отеля «Васильевский» пригласит на Ваше торжество тамаду и музыкантов. Они будут развлекать, и петь для Вас в течение всего пребывания у нас. По желанию, руководство предприятия может подобрать наиболее понравившейся сценарий (в зависимости от вида корпоративного праздника) и стать непосредственно главными героями импровизированных постановок.
              </p>
              <p className={styles['card__text']}>На сегодня Парк-отель «Васильевский» является одним из наиболее благородных загородных заведений, где можно качественно, недорого и в любом составе отдохнуть и повеселиться.
              </p>
            </div>

          </div>

          <div className={styles.content__right}>
            <div className={styles.sliders}>
              <Swiper slidesPerView={1} modules={[Pagination, Navigation]} navigation={true} pagination={{ clickable: true }}>
                {images.map((image) => (
                  <SwiperSlide key={image.id}>
                    <Image alt={image.alt ? image.alt : ''} key={image.id} src={image.src} width={850} height={500}></Image>
                  </SwiperSlide>
                ))}
              </Swiper>
              <Button variant='primary' href='#' className={styles.content__button} >Забронировать мероприятие</Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
