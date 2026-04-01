'use client';

import { startTransition, useState } from 'react';
import Image from 'next/image';
import styles from './ExpandableServices.module.scss';
import Button from '../button';
import { ViewTransition } from 'react';

interface Service {
  id: string;
  title: string;
  icon: string;
}

interface ExpandableServicesProps {
  services: Service[];
  visibleCount?: number;
}

export function ExpandableServices({ services, visibleCount = 11 }: ExpandableServicesProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleServices = isExpanded ? services : services.slice(0, visibleCount);
  const hiddenCount = services.length - visibleCount;
  const showButton = !isExpanded && hiddenCount > 0;

  const handleExpand = () => {
    startTransition(() => {
      setIsExpanded(true);
    });
  };

  return (
    <div className={styles.services}>
      <ul className={styles.services__list}>
        {visibleServices.map((service) => (
          <ViewTransition key={service.id}>
            <li className={styles.services__item}>
              <Image src={service.icon} alt={service.title} width={24} height={24} />
              <p>{service.title}</p>
            </li>
          </ViewTransition>
        ))}
        {showButton && (
          <li>
            <Button variant="secondary" onClick={handleExpand} className={styles.services__button}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 5V19M5 12H19"
                  stroke="#222222"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{hiddenCount} услуг</span>
            </Button>
          </li>
        )}
      </ul>
    </div>
  );
}
