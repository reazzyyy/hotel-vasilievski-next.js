export interface RentTab {
  id: string;
  label: string;
  alias_ru?: string;
}

export interface RoomCardData {
  id: string;
  category: string;
  alias: string; 
  alias_ru: string;
  title: string;
  description: string;
  characteristics: { icon: string; title: string }[];
  images: string[];
  price: string;
}

export interface RentSectionClientProps {
  items: RoomCardData[];
  tabs: RentTab[];
  isTouchDevice?: boolean;
  isMobile?: boolean;
}


