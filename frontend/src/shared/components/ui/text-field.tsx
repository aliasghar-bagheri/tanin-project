'use client';

import { UseFormReturn, FieldPath, FieldValues } from 'react-hook-form';
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from './form';
import { Input } from './input';
import { HTMLInputTypeAttribute } from 'react';

interface ITextFieldProps<TFieldValues extends FieldValues> {
  form: UseFormReturn<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  placeholder?: string;
  readOnly?: boolean;
  isRequired?: boolean;
  description?: string;
  type?: HTMLInputTypeAttribute;
  disabled?: boolean;
  dir?: 'rtl' | 'ltr';
}

const TextField = <TFieldValues extends FieldValues>({
  form,
  name,
  label,
  placeholder,
  readOnly = false,
  isRequired = false,
  description,
  disabled = false,
  dir = 'rtl',
  type = 'text',
}: ITextFieldProps<TFieldValues>) => {
  return (
    <FormField
      name={name}
      control={form.control}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel>
              <div className="flex items-center gap-x-1">
                {label}
                {isRequired && <span className="text-destructive">*</span>}
              </div>
            </FormLabel>
          )}
          <FormControl>
            <Input
              {...field}
              placeholder={placeholder}
              disabled={disabled}
              dir={dir}
              readOnly={readOnly}
              type={type}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default TextField;
