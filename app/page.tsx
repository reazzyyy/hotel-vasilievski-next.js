import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';
import { Callback } from '@features/Сallback/ui/Callback';

export default function Home() {
  return (
    <>
      <RoomsSection />
      <Callback
        title="И еще >20 видов развлечений!"
        description="Оставьте ваш номер телефона, и мы расскажем вам, как классно провести время в нашем отеле!!"
      />
    </>
  );
}
