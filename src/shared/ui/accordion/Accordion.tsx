'use client';
import { Children, useState } from 'react';
import styles from './Accordion.module.scss';
import clsx from 'clsx';
import type { AccordionItemProps } from './model';

import { useIsMobile } from '@shared/lib/hooks/index';

export function Accordion(props: AccordionItemProps) {
  const [openItems, setOpenItems] = useState<(string | number)[]>([]);

  const toggleItem = (id: string | number) => {
    if (props.singleOpen) {
      setOpenItems(openItems.includes(id) ? [] : [id]);
    } else {
      setOpenItems(openItems.includes(id) ? openItems.filter((itemId) => itemId !== id) : [...openItems, id]);
    }
  };

  const isOpen = openItems.includes(props.itemId);

  const isMobile = useIsMobile(768);

  return (
    <div className={clsx(styles.accordion, props.className)}>
      <div className={clsx(styles.item, { [styles.open]: isOpen })}>
        <button className={styles.header} onClick={() => toggleItem(props.itemId)} aria-expanded={isOpen}>
          <span className={styles.title}>{props.title}</span>
          <div className={styles.contentWrapper}>
            {isMobile && <div className={styles.content}>{props.children}</div>}
          </div>
          <span className={styles.icon}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={clsx(styles.iconSvg, { [styles.open]: isOpen })}
            >
              <rect x="4" y="11" width="16" height="2" fill="currentColor" className={styles.horizontalLine} />
              <rect x="11" y="4" width="2" height="16" fill="currentColor" className={styles.verticalLine} />
            </svg>
          </span>
        </button>

        <div className={styles.contentWrapper}>
          {!isMobile && <div className={styles.content}>{props.children}</div>}
        </div>
      </div>
    </div>
  );
}
