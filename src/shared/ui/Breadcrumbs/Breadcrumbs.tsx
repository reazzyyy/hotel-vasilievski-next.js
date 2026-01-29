import styles from './Breadcrumbs.module.scss';
import Link from 'next/link';

export type Breadcrumb = {
  label: string;
  href: string;
};

export type BreadcrumbsProps = {
  items: Breadcrumb[];
};

export const BREADCRUMBS_ITEMS = [
  {
    label: 'Главная',
    href: '/',
  },
];

export function Breadcrumbs(props: BreadcrumbsProps) {
  return (
    <section className={styles.breadcrumbs}>
      <div className="container">
        <nav>
          <ul className={styles.breadcrumbs__list}>
            {props.items.map((item) => (
              <li key={item.href} className={styles.breadcrumbs__item}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
