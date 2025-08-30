'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { loginSchema, LoginFormData } from '../types/user.schema';
import PasswordField from '@/shared/components/ui/password-field';
import TextField from '@/shared/components/ui/text-field';
import SubmitButton from '@/shared/components/ui/submit-button';
import FormWrapper from '@/shared/components/ui/form-wrapper';

interface ILoginFormProps {
  onSubmit: (credential: LoginFormData) => void;
  isSubmitting?: boolean;
}

export default function LoginForm({ onSubmit, isSubmitting }: ILoginFormProps) {
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  return (
    <FormWrapper
      form={form}
      onSubmit={onSubmit}
      disabled={isSubmitting}
      className="max-w-md space-y-4 w-full">
      <TextField form={form} type="email" name="email" placeholder="example@gmail.com" />
      <PasswordField form={form} name="password" label="رمز عبور" placeholder="***********" />

      <SubmitButton
        disabled={!form.formState.isValid || form.formState.isSubmitting}
        className="w-full"
        type="submit"
        isLoading={isSubmitting || form.formState.isSubmitting}>
        ورود
      </SubmitButton>
    </FormWrapper>
  );
}
