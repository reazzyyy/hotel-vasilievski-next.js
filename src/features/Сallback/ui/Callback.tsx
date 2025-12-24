'use client';
import { useState, useId, useEffect } from 'react';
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

type FormState = {
  success?: boolean;
  errors?: {
    name?: string[];
    phone?: string[];
    message?: string[];
    privacyPolicy?: string[];
  };
  error?: string;
};

export function Callback(props: CallbackProps) {
  const formId = useId();
  const [isPending, setIsPending] = useState(false);
  const [state, setState] = useState<FormState>({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    privacyPolicy: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  useEffect(() => {
    if (state.success) {
      setFormData({
        name: '',
        phone: '',
        message: '',
        privacyPolicy: false,
      });
    }
  }, [state.success]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setState({});

    try {
      const response = await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        setState(result);
      } else {
        setState({ success: true });
      }
    } catch {
      setState({ error: 'Ошибка сети' });
    } finally {
      setIsPending(false);
    }
  };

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
          <form onSubmit={handleSubmit} className={styles['callback__form']}>
            <fieldset className={styles['callback__inputs']}>
              <Input
                name="name"
                className={styles['callback__input']}
                type="text"
                placeholder="Имя*"
                required
                value={formData.name}
                onChange={handleInputChange}
                error={state.errors?.name}
              />
              <Input
                name="phone"
                className={styles['callback__input']}
                type="tel"
                placeholder="Телефон*"
                required
                value={formData.phone}
                onChange={handleInputChange}
                error={state.errors?.phone}
              />
            </fieldset>
            {props.variant === 'textarea' && (
              <Textarea
                name="message"
                placeholder="Сообщение"
                value={formData.message}
                onChange={handleInputChange}
                error={state.errors?.message}
              />
            )}
            <fieldset className={styles['callback__checkbox']}>
              <Checkbox
                id={`privacyPolicy-${formId}`}
                name="privacyPolicy"
                label="Отправляя форму, Вы соглашаетесь с "
                checked={formData.privacyPolicy}
                onChangeAction={(checked) => setFormData((prev) => ({ ...prev, privacyPolicy: checked }))}
                error={state.errors?.privacyPolicy}
              />
              <Link className={styles['callback__link']} href="/privacy-policy">
                {' '}
                Политикой конфиденциальности
              </Link>
            </fieldset>

            <Button
              className={styles['callback__button']}
              variant="tertiary"
              type="submit"
              disabled={isPending}
            >
              {isPending ? 'Отправка...' : 'Отправить'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
