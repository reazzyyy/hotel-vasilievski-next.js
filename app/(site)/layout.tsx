import type { ReactNode } from 'react';
import '../globals.scss';

import { CallbackWithReset } from '@features/Callback';
import { Map } from '@widgets/Map';
import { ContactInfo } from '@widgets/Map/ui/ContactInfo';



export default function SiteLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      {children}

      <CallbackWithReset
        title="Всё готово!"
        description="Ждём только вас, оставьте ваш номер, и мы свяжемся с вами"
        variant="textarea"
        id="fos2"
      />

      <Map>
        <ContactInfo />
      </Map>

    </>
  );
}
