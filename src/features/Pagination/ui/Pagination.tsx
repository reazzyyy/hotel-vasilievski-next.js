import styles from './Pagination.module.scss';
import clsx from 'clsx';
import Link from 'next/link';
import type { PaginationProps } from '../model';

const PAGES_VISIBLE_LIMIT = 5;
// const BASE_PATH = '/promotion';


function getVisiblePages(currentPage: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= PAGES_VISIBLE_LIMIT + 2) {

    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: Array<number | 'ellipsis'> = [];
  const halfLimit = Math.floor(PAGES_VISIBLE_LIMIT / 2);

  let startPage = Math.max(2, currentPage - halfLimit);
  let endPage = Math.min(totalPages - 1, currentPage + halfLimit);


  if (startPage === 2) {
    endPage = Math.min(totalPages - 1, PAGES_VISIBLE_LIMIT + 1);
  } else if (endPage === totalPages - 1) {
    startPage = Math.max(2, totalPages - PAGES_VISIBLE_LIMIT);
  }

  pages.push(1);

  if (startPage > 2) {
    pages.push('ellipsis');
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  if (endPage < totalPages - 1) {
    pages.push('ellipsis');
  }

  pages.push(totalPages);

  return pages;
}

function buildPageUrl(page: number, path: string): string {
  return `${path}?page=${page}`;
}

export function Pagination({ page, total, path }: PaginationProps & { path: string; }) {
  if (total <= 1) {
    return null;
  }

  const visiblePages = getVisiblePages(page, total);
  const hasPrevPage = page > 1;
  const hasNextPage = page < total;

  return (
    <div className={styles.pagination}>
      {hasPrevPage && (
        <Link
          className={clsx(styles['pagination__item'], styles['pagination__item--prev'])}
          href={buildPageUrl(page - 1, path)}
          aria-label="Предыдущая страница"
        >
          {'<'}
        </Link>
      )}

      {visiblePages.map((pageNumber, index) => {
        if (pageNumber === 'ellipsis') {
          return (
            <div key={`ellipsis-${index}`} className={styles['pagination__item']}>
              ...
            </div>
          );
        }

        const isActive = pageNumber === page;

        return (
          <Link
            key={pageNumber}
            className={clsx(
              styles['pagination__item'],
              isActive && styles['pagination__item--active']
            )}
            href={buildPageUrl(pageNumber, path)}
            aria-label={`Страница ${pageNumber}`}
            aria-current={isActive ? 'page' : undefined}
          >
            {pageNumber}
          </Link>
        );
      })}

      {hasNextPage && (
        <Link
          className={clsx(styles['pagination__item'], styles['pagination__item--next'])}
          href={buildPageUrl(page + 1, path)}
          aria-label="Следующая страница"
        >
          {'>'}
        </Link>
      )}
    </div>
  );
}
