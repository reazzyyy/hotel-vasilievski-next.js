import { TAGS } from '../../model';
import type { Tag } from '../../model';
import {HeroSection} from './HeroSection';

export function HeroSectionServer() {
  return <HeroSection tags={TAGS} />;
}