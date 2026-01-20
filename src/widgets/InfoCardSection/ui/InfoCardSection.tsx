import { EVENTS_DATA } from '../model/types';
import { CardInfo } from '@shared/ui/cardInfo/CardInfo';
import { Pagination } from '@features/Pagination';
import styles from './InfoCardSection.module.scss';


export default function InfoCardSection({
  searchParams,
  title
}: {
  searchParams?: { page?: string };
  title?: string;
}) {
  const page = Number(searchParams?.page ?? 1);

  return (
    <section className={styles.section}>
      <div className="container">
        <h1 className="title">{title}</h1>
        <div className={styles.cards__container}>
          {EVENTS_DATA.map(item => (
            <CardInfo key={item.id} {...item} />
          ))}
        </div>

        <Pagination page={page} total={12} />
      </div>
    </section>
  );
}
