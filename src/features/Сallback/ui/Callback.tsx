'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { submitCallback, type FormState } from '../model/actions';
import clsx from 'clsx';
import Link from 'next/link';
import Input from '@shared/ui/input/Input';
import Button from '@shared/ui/button/Button';
import Checkbox from '@shared/ui/checkbox/Checkbox';
import Textarea from '@shared/ui/textarea/Textarea';
import styles from './Callback.module.scss';

type CallbackProps = {
  title: string;
  description: string;
  variant?: 'textarea';
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button className={styles['callback__button']} variant="tertiary" type="submit" disabled={pending}>
      {pending ? 'Отправка...' : 'Отправить'}
    </Button>
  );
}

const initialState: FormState = {};

export function Callback(props: CallbackProps) {
  const [state, formAction] = useActionState(submitCallback, initialState);

  if (state.success) {
    return (
      <section className={styles.callback}>
        <div className={clsx('container', styles['callback-container'])}>
          <div className={styles['callback-content']}>
            <h2>Спасибо!</h2>
            <p>Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.callback}>
      <div className={clsx('container', styles['callback-container'])}>
        <div className={styles['callback-content']}>
          <h2>{props.title}</h2>
          <p>{props.description}</p>
          {state.error && <p className={styles['callback__error']}>{state.error}</p>}
          <form action={formAction} className={styles['callback__form']}>
            <fieldset className={styles['callback__inputs']}>
              <Input
                name="name"
                className={styles['callback__input']}
                type="text"
                placeholder="Имя*"
                required
                error={state.errors?.name}
              />
              <Input
                name="phone"
                className={styles['callback__input']}
                type="tel"
                placeholder="Телефон*"
                required
                error={state.errors?.phone}
              />
            </fieldset>
            {props.variant === 'textarea' && (
              <Textarea name="message" placeholder="Сообщение" error={state.errors?.message} />
            )}
            <fieldset className={styles['callback__checkbox']}>
              <Checkbox
                id="privacyPolicy"
                name="privacyPolicy"
                label="Отправляя форму, Вы соглашаетесь с "
                error={state.errors?.privacyPolicy}
              />
              <Link className={styles['callback__link']} href="/privacy-policy">
                {' '}
                Политикой конфиденциальности
              </Link>
            </fieldset>

            <SubmitButton />
          </form>
        </div>
      </div>
    </section>
  );
}
