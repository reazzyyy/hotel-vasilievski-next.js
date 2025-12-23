import clsx from 'clsx';
import Link from 'next/link';
import Input from '@shared/ui/input/Input';
import Button from '@shared/ui/button/Button';
import Checkbox from '@shared/ui/checkbox/Checkbox';
import styles from './Callback.module.scss';

type CallbackProps = {
  title: string;
  description: string;
  form: {
    name: string;
    phone: string;
    privacyPolicy: string;
  };
  variant?: 'textarea';
};

export function Callback() {
  return (
    <section className={styles.callback}>
      <div className={clsx('container', styles['callback-container'])}>
        <h2>Заказать обратный звонок</h2>
        <p>Оставьте ваш номер телефона, и мы расскажем вам, как классно провести время в нашем отеле!</p>
        <form className={styles['callback__form']}>
          <fieldset className={styles['callback__inputs']}>
            <Input className={styles['callback__input']} type="text" placeholder="Имя*" required />
            <Input className={styles['callback__input']} type="tel" placeholder="Телефон*" required />
          </fieldset>
          <fieldset className={styles['callback__checkbox']}>
            <Checkbox id="privacyPolicy" label="Отправляя форму, Вы соглашаетесь с " />
            <Link className={styles['callback__link']} href="/privacy-policy">
              {' '}
              Политикой конфиденциальности
            </Link>
          </fieldset>
          <Button className={styles['callback__button']} variant="tertiary" type="submit">
            Отправить
          </Button>
        </form>
      </div>
    </section>
  );
}
