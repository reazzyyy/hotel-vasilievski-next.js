import Image from 'next/image';
import styles from './GallerySection.module.scss';
import { GalleryItemsList } from '@shared/ui/galleryItem/model';

export function Gallery({ images }: GalleryItemsList) {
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
