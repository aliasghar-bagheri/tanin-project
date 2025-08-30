import { ReactNode } from 'react';
import { Form } from './form';
import { FieldValues, UseFormReturn } from 'react-hook-form';

interface IFormWrapperProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

const FormWrapper = <T extends FieldValues>({
  form,
  onSubmit,
  disabled,
  children,
  className = '',
}: IFormWrapperProps<T>) => {
  return (
    <Form {...form}>
      <fieldset disabled={disabled}>
        <form onSubmit={form.handleSubmit(onSubmit)} className={`space-y-3 ${className}`}>
          {children}
        </form>
      </fieldset>
    </Form>
  );
};

export default FormWrapper;
