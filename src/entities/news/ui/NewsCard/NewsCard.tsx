import { NewsCardProps } from '@entities/news/model/types';
import styles from './NewsCard.module.scss';
import { CardInfo } from '@shared/ui/cardInfo/cardInfo'; 

export function NewsCard(props: NewsCardProps) {
  return (
    <CardInfo
    imageSrc={props.images}
    date={props.date}
    title={props.title}
    className={styles.newsCard}
  />
  );
}
