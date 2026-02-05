'use client';

import { GALLERY_TABS } from '../model/types';
import type { GallerySectionProps } from '@shared/ui/galleryItem/model';
import styles from './GallerySection.module.scss';
import { Tabs } from '@features/Tabs';
import { useState } from 'react';
import clsx from 'clsx';
import { Gallery } from './Gallery';

export function GallerySection({ images, children, className }: GallerySectionProps & { className?: string; }) {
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

        <Gallery images={filteredImages} />

        {children}
      </div>
    </section>
  );
}
