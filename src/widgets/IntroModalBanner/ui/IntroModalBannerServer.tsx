import { IntroModalBanner } from './IntroModalBanner';
import { getIntroModalBannerData } from '@shared/api/bitrix/introBanner';


export async function IntroModalBannerServer() {
  const data = await getIntroModalBannerData();
  if (!data) {
    return null;
  }

  return <IntroModalBanner cards={data.cards} />;
}
