'use client';

import { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from './form';
import { Textarea } from './textarea';

interface ITextareaFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  isRequired?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  dir?: 'rtl' | 'ltr';
  className?: string;
}

const TextareaField = <T extends FieldValues>({
  form,
  name,
  label,
  placeholder,
  readOnly = false,
  isRequired = false,
  disabled = false,
  dir = 'rtl',
  className = '',
}: ITextareaFieldProps<T>) => {
  return (
    <FormField
      name={name}
      control={form.control}
      render={({ field }) => (
        <FormItem className={className}>
          {label && (
            <FormLabel>
              <div className="flex items-center gap-x-1">
                {label}
                {isRequired && <span className="text-destructive">*</span>}
              </div>
            </FormLabel>
          )}
          <FormControl>
            <Textarea
              {...field}
              placeholder={placeholder}
              disabled={disabled}
              dir={dir}
              value={field.value || ''}
              readOnly={readOnly}
              className="resize-none h-32"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default TextareaField;
