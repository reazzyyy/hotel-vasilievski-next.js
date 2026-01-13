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

type ValidationErrors = {
  name?: string[];
  phone?: string[];
  message?: string[];
  privacyPolicy?: string[];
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
  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    message: false,
    privacyPolicy: false,
  });
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  // Функция валидации полей
  const validateField = (name: string, value: string | boolean): string[] => {
    const errors: string[] = [];

    switch (name) {
      case 'name':
        if (typeof value === 'string') {
          if (!value.trim()) {
            errors.push('Имя обязательно для заполнения');
          } else if (value.trim().length < 2) {
            errors.push('Имя должно содержать минимум 2 символа');
          }
        }
        break;
      case 'phone':
        if (typeof value === 'string') {
          if (!value.trim()) {
            errors.push('Телефон обязателен для заполнения');
          } else {
            const phoneRegex = /^[\d\s\+\-\(\)]+$/;
            if (!phoneRegex.test(value)) {
              errors.push('Некорректный формат телефона');
            } else if (value.replace(/\D/g, '').length < 10) {
              errors.push('Телефон должен содержать минимум 10 цифр');
            }
          }
        }
        break;
      case 'privacyPolicy':
        if (typeof value === 'boolean' && !value) {
          errors.push('Необходимо согласиться с политикой конфиденциальности');
        }
        break;
    }

    return errors;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Валидация при изменении, если поле уже было "затронуто"
    if (touched[name as keyof typeof touched]) {
      const errors = validateField(name, newValue);
      setValidationErrors((prev) => ({
        ...prev,
        [name]: errors.length > 0 ? errors : undefined,
      }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Валидация при потере фокуса
    const value = formData[name as keyof typeof formData];
    const errors = validateField(name, value);
    setValidationErrors((prev) => ({
      ...prev,
      [name]: errors.length > 0 ? errors : undefined,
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
      setTouched({
        name: false,
        phone: false,
        message: false,
        privacyPolicy: false,
      });
      setValidationErrors({});
    }
  }, [state.success]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Проверяем валидность всех полей
    const nameErrors = validateField('name', formData.name);
    const phoneErrors = validateField('phone', formData.phone);
    const privacyErrors = validateField('privacyPolicy', formData.privacyPolicy);

    // Если есть ошибки, отмечаем все поля как touched и показываем ошибки
    if (nameErrors.length > 0 || phoneErrors.length > 0 || privacyErrors.length > 0) {
      setTouched({
        name: true,
        phone: true,
        message: true,
        privacyPolicy: true,
      });
      setValidationErrors({
        name: nameErrors.length > 0 ? nameErrors : undefined,
        phone: phoneErrors.length > 0 ? phoneErrors : undefined,
        privacyPolicy: privacyErrors.length > 0 ? privacyErrors : undefined,
      });
      return; // Не отправляем форму
    }

    setIsPending(true);
    setState({});

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BITRIX_BASE_URL}local/ajax/add_form.php`, {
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
                value={formData.name}
                onChange={handleInputChange}
                onBlur={() => handleBlur('name')}
                error={validationErrors.name || state.errors?.name}
              />
              <Input
                name="phone"
                className={styles['callback__input']}
                type="tel"
                placeholder="Телефон*"
                value={formData.phone}
                onChange={handleInputChange}
                onBlur={() => handleBlur('phone')}
                error={validationErrors.phone || state.errors?.phone}
              />
            </fieldset>
            {props.variant === 'textarea' && (
              <Textarea
                name="message"
                placeholder="Сообщение"
                value={formData.message}
                onChange={handleInputChange}
                onBlur={() => handleBlur('message')}
                error={validationErrors.message || state.errors?.message}
              />
            )}
            <fieldset className={styles['callback__checkbox']}>
              <Checkbox
                id={`privacyPolicy-${formId}`}
                name="privacyPolicy"
                label="Отправляя форму, Вы соглашаетесь с "
                checked={formData.privacyPolicy}
                onChangeAction={(checked) => {
                  const newValue = checked;
                  setFormData((prev) => ({ ...prev, privacyPolicy: newValue }));
                  setTouched((prev) => ({ ...prev, privacyPolicy: true }));

                  const errors = validateField('privacyPolicy', newValue);
                  setValidationErrors((prev) => ({
                    ...prev,
                    privacyPolicy: errors.length > 0 ? errors : undefined,
                  }));
                }}
              />
              <Link className={styles['callback__link']} href="/privacy-policy">
                {' '}
                Политикой конфиденциальности
              </Link>
              {validationErrors.privacyPolicy && (
                <span className={styles['callback-policy__error']}>{validationErrors.privacyPolicy}</span>
              )}
            </fieldset>

            <Button className={styles['callback__button']} variant="tertiary" type="submit" disabled={isPending}>
              {isPending ? 'Отправка...' : 'Отправить'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
