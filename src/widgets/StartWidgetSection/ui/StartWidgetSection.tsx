'use client';

import { useEffect, useRef } from 'react';
import styles from './StartWidgetSection.module.scss';

const WIDGET_SRC = 'https://pms.frontdesk24.ru/onlineWidget/startWidget.js';
const WIDGET_ID = '772F0121-1678-4D12-8844-1AE6393E6F0C';

type WindowWithWidget = Window & { FD24StartWidget?: { createWidget: (...args: unknown[]) => void } };

export function StartWidgetSection() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const script = document.createElement('script');
    script.src = WIDGET_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      (window as WindowWithWidget).FD24StartWidget?.createWidget(
        'start-widget',
        WIDGET_ID,
        undefined,
        '/booking',
      );
    };
    document.body.appendChild(script);
  }, []);

  return (
    <section className={styles['widget']}>
      <div className="container">
        <div id="start-widget" className={styles['widget__item']} />
      </div>
    </section>
  );
}
