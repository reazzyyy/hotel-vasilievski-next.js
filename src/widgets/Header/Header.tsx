'use client';

import { useEffect, useState } from 'react';
import { HeaderDesktop } from '../HeaderDesktop/HeaderDesktop';
import { HeaderLaptop } from '../HeaderLaptop/HeaderLaptop';
import { HeaderTablet } from '../HeaderTablet/HeaderTablet';
import { HeaderMobile } from '../HeaderMobile/HeaderMobile';

export function Header() {
  const [windowWidth, setWindowWidth] = useState<number | null>(null);

  useEffect(() => {
    setWindowWidth(window.innerWidth);

    const handleResize = () => setWindowWidth(window.innerWidth);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (windowWidth === null) return null;

  if (windowWidth >= 1700) return <HeaderDesktop />;
  if (windowWidth >= 1280) return <HeaderLaptop />;
  if (windowWidth >= 744) return <HeaderTablet />;
  return <HeaderMobile />;
}
