'use client';

import { Input } from '@/shared/components/ui/input';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { ChangeEvent, FocusEvent, useCallback } from 'react';

type IFormattedNumberInputProps<T extends FieldValues> = {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  allowDecimals?: boolean;
  isRequired?: boolean;
  readOnly?: boolean;
};

export const FormattedNumberInput = <T extends FieldValues>({
  form,
  name,
  label,
  placeholder,
  allowDecimals = true,
  isRequired = false,
  readOnly = false,
}: IFormattedNumberInputProps<T>) => {
  const formatNumber = useCallback(
    (value: string | number): string => {
      if (value === undefined || value === null || value === '') return '';

      const stringValue = value.toString();

      const cleanedValue = stringValue.replace(allowDecimals ? /[^0-9.]/g : /[^0-9]/g, '');

      const parts = cleanedValue.split('.');
      if (parts.length > 2) return parts[0];

      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    },
    [allowDecimals]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>, onChange: <T>(value: T) => void) => {
      const rawValue = e.target.value.replace(/,/g, '');
      const numericValue = allowDecimals
        ? Number.parseFloat(rawValue)
        : Number.parseInt(rawValue, 10);

      if (!isNaN(numericValue)) {
        onChange(numericValue);
      } else if (rawValue === '') {
        onChange('');
      }
    },
    [allowDecimals]
  );

  const handleBlur = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      const formatted = formatNumber(e.target.value.replace(/,/g, ''));
      e.target.value = formatted;
    },
    [formatNumber]
  );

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
              type="text"
              inputMode={allowDecimals ? 'decimal' : 'numeric'}
              placeholder={placeholder}
              readOnly={readOnly}
              value={formatNumber(field.value)}
              onChange={(e) => {
                e.target.value = formatNumber(e.target.value.replace(/,/g, ''));
                handleChange(e, field.onChange);
              }}
              onBlur={handleBlur}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
