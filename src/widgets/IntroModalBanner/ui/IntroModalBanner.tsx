'use client';

import { IntroModalBannerSlider } from '@entities/introModalBanner/ul/IntroModalBannerSlider/IntroModalBannerSlider';
import { INTRO_MODAL_BANNER_SM } from '@entities/introModalBanner/model';
import styles from './IntroModalBanner.module.scss';
import { useEffect, useState } from 'react';
import { Button } from '@shared/ui';
import Image from 'next/image';

export function IntroModalBanner() {
  const [isModalOpen, setIsModalOpen] = useState(true);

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
            <IntroModalBannerSlider cards={INTRO_MODAL_BANNER_SM} />
            <Button variant="icon" className={styles.modal__close} onClick={() => setIsModalOpen(false)}>
              <Image src={'/x-mark.svg'} alt="Закрыть" width={24} height={24} />
            </Button>
          </div>
        </div>
      </>
    )
  );
}

