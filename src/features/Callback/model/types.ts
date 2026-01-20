export type CallbackProps = {
  title: string;
  description: string;
  variant?: 'textarea';
};

export type FormState = {
  success?: boolean;
  errors?: {
    name?: string[];
    phone?: string[];
    message?: string[];
    privacyPolicy?: string[];
  };
  error?: string;
};

export type ValidationErrors = {
  name?: string[];
  phone?: string[];
  message?: string[];
  privacyPolicy?: string[];
};
