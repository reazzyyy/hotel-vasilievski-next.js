'use client';

import { IntroModalBannerSlider } from '@entities/introModalBanner';
import type { IntroModalBannerSliderProps } from '@shared/api/bitrix/introBanner/';
import styles from './IntroModalBanner.module.scss';
import { useLayoutEffect, useState } from 'react';
import { Button } from '@shared/ui';
import Image from 'next/image';

export function IntroModalBanner({ cards }: { cards: IntroModalBannerSliderProps['cards']; }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useLayoutEffect(() => {
    const wasShown = sessionStorage.getItem('introModalShown');
    if (!wasShown) {
      setIsModalOpen(true);
    }
  }, []);

  const handleClose = () => {
    setIsModalOpen(false);
    sessionStorage.setItem('introModalShown', 'true');
  };

  if (!isModalOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={handleClose}></div>
      <div className="container">
        <div className={styles['intro-modal-banner']}>
          <IntroModalBannerSlider cards={cards} onHandleClose={handleClose} />
          <Button variant="icon" className={styles.modal__close} onClick={handleClose}>
            <Image src={'/_static/x-mark.svg'} alt="Закрыть" width={24} height={24} />
          </Button>
        </div>
      </div>
    </>
  );
}
