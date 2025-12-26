import type { AboutHotelProps } from './type';
import Image from 'next/image';

export function AboutHotelCard(props: AboutHotelProps) {
  return <Image alt="" key={props.id} src={props.images} width={850} height={560}></Image>;
}
