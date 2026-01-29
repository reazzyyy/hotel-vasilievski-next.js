'use client';

import Image from 'next/image';
import styles from './CopyItem.module.scss';
import { useState } from 'react';
import clsx from 'clsx';
export function CopyItem({ text, className, link }: { text: string; className?: string; link?: string; }) {
  const [isCopied, setIsCopied] = useState(false);
  return (
    <div className={clsx(styles.copy__item, className && styles[className])}>
      {link ? (
        <a href={link} target='_blank' rel='noopener noreferrer'>
          {text}
        </a>
      ) : (
        <span>{text}</span>
      )}
      {isCopied ? (
        <span className={styles.copy__text}>Скопировано</span>
      ) : (
        <div className={styles.copy__icon} onClick={() => {
          navigator.clipboard.writeText(text || '');
          setIsCopied(true);
        }}><Image src={'/_static/clip.svg'} alt='Icon' width={24} height={24} />
        </div>
      )}
    </div>
  );
}
