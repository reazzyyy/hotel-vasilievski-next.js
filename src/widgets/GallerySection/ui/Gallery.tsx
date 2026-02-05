import Image from 'next/image';
import styles from './GallerySection.module.scss';
import type { GalleryItemsList } from '@shared/api/bitrix/gallery';

type GalleryProps = {
  images: GalleryItemsList;
};

export function Gallery({ images }: GalleryProps) {
  return (
    <div className={styles['gallery__wrapper']}>
      {images.map((image) => (
        <Image
          key={image.id}
          className={styles['gallery__image']}
          src={image.image}
          alt={image.alt ?? 'Изображение из галлереи отеля'}
          height={300}
          width={415}
        />
      ))}
    </div>
  );
}
