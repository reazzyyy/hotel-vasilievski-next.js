import styles from './page.module.scss';
import { HeroSection } from './ui/HeroSection/HeroSection';
import { HERO_DATA } from './model';
import { ComplexCards } from './ui/ComplexCards/ComplexCards';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

const breadcrumbs = [...BREADCRUMBS_ITEMS, {
  label: 'Ресторанный комплекс',
  href: '/complex',
}];

export default function ComplexPage() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection {...HERO_DATA} />

      <ComplexCards />
    </>
  );
}
