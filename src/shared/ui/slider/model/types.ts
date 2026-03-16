export type SliderImage = {
  id: string;
  src: string;
  alt?: string;
};

export type SliderProps = {
  images: SliderImage[];
  maxThumbnails?: number;
};
