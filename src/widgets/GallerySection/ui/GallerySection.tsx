'use client';

import Image from 'next/image';
import { GALLERY_TABS } from '../model/types';
import type { GalleryItemsList } from '@shared/ui/galleryItem/model';
import styles from './GallerySection.module.scss';
import { Tabs } from '@features/Tabs';
import { useState } from 'react';
import clsx from 'clsx';

export function GallerySection({ images, children, className }: GalleryItemsList & { className?: string; }) {
  const [activeTab, setActiveTab] = useState<string>('all');

  const onTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const filteredImages = activeTab === 'all' ? images : images.filter((card) => card.category === activeTab);

  const groupedImages = [];
  for (let i = 0; i < filteredImages.length; i += 5) {
    groupedImages.push(filteredImages.slice(i, i + 5));
  }

  return (
    <section className={clsx(styles['gallery'], className)}>
      <div className="container">
        <h2 className={styles['gallery__title']}>Фотогалерея</h2>
        <Tabs tabs={GALLERY_TABS} activeTab={activeTab} onTabChange={onTabChange} variant={'white'} />
        <div className={styles['gallery__wrapper']}>
          {filteredImages.map((card) => (
            <Image
              key={card.id}
              className={styles['gallery__image']}
              src={card.image}
              alt={'Изображение из галлереи отеля'}
              height={300}
              width={415}
            />
          ))}
        </div>

        {children}
      </div>
    </section>
  );
}
