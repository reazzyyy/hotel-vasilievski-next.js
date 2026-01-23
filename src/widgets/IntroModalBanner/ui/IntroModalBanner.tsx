'use client';

import { IntroModalBannerSlider } from '@entities/introModalBanner';
import type { IntroModalBannerSliderProps } from '@shared/api/bitrix/introBanner/';
import styles from './IntroModalBanner.module.scss';
import { useEffect, useState } from 'react';
import { Button } from '@shared/ui';
import Image from 'next/image';

export function IntroModalBanner({ cards }: IntroModalBannerSliderProps) {
  const [isModalOpen, setIsModalOpen] = useState(true);
console.log('IntroModalBanner Deploy version: 23.01.2026 14,41');
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isModalOpen]);

  return (
    isModalOpen && (
      <>
        <div className={styles.overlay} onClick={() => setIsModalOpen(false)}></div>
        <div className="container">
          <div className={styles['intro-modal-banner']}>
            <IntroModalBannerSlider cards={cards} />
            <Button variant="icon" className={styles.modal__close} onClick={() => setIsModalOpen(false)}>
              <Image src={'/_static/x-mark.svg'} alt="Закрыть" width={24} height={24} />
            </Button>
          </div>
        </div>
      </>
    )
  );
}

