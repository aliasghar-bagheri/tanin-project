'use client';

import { Input } from './input';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import type { Path, UseFormReturn } from 'react-hook-form';

interface INumberInputProps<T extends object> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  isRequired?: boolean;
  placeholder?: string;
  description?: string;
  readOnly?: boolean;
}
export const NumberInput = <T extends object>({
  form,
  name,
  label,
  placeholder,
  description,
  isRequired = false,
  readOnly = false,
}: INumberInputProps<T>) => {
  return (
    <FormField
      control={form.control}
      name={name}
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
              type="number"
              inputMode="numeric"
              placeholder={placeholder}
              readOnly={readOnly}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
