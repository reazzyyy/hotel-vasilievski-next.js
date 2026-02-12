'use client';

// import { GALLERY_TABS } from '../model/types';
import type { GallerySectionProps } from '@shared/ui/galleryItem/model';
import styles from './GallerySection.module.scss';
import { Tab, Tabs } from '@features/Tabs';
import { useState } from 'react';
import clsx from 'clsx';
import { Gallery } from './Gallery';

export function GallerySection({ items, tabs, children, className }: GallerySectionProps & { className?: string; }) {
  const [activeTab, setActiveTab] = useState(tabs?.[0] || null);

  const onTabChange = (tab: Tab) => {
    setActiveTab(tab);
  };

  const filteredImages = activeTab?.title === 'all' ? items : items.filter((card) => card.category === activeTab?.title);

  const groupedImages = [];
  for (let i = 0; i < filteredImages.length; i += 5) {
    groupedImages.push(filteredImages.slice(i, i + 5));
  }

  return (
    <section className={clsx(styles['gallery'], className)}>
      <div className="container">
        <h2 className={styles['gallery__title']}>Фотогалерея</h2>
        {tabs &&
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} variant={'white'} />
        }
        <Gallery images={filteredImages} />

        {children}
      </div>
    </section>
  );
}
