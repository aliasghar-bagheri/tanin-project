'use client';

import type { Path, PathValue, UseFormReturn } from 'react-hook-form';
import { MultiSelectCombobox } from './multi-select-combobox';
import { FormField, FormItem, FormLabel, FormMessage } from './form';
import { useCallback } from 'react';

interface IOption {
  value: string | number;
  label: string;
}

interface IMultiSelectComboboxFieldProps<T extends object> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  options: IOption[];
  isRequired?: boolean;
  disabled?: boolean;
}

const MultiSelectComboboxField = <T extends object>({
  form,
  name,
  label,
  placeholder = 'یک گزینه انتخاب کنید',
  options,
  isRequired = false,
  disabled = false,
}: IMultiSelectComboboxFieldProps<T>) => {
  const handleChange = useCallback(
    (value: string[]) => {
      form.setValue(name, value as PathValue<T, Path<T>>);
    },
    [form, name]
  );

  return (
    <FormField
      name={name}
      control={form.control}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          {label && (
            <FormLabel>
              <div className="flex items-center gap-x-1">
                {label}
                {isRequired && <span className="text-destructive">*</span>}
              </div>
            </FormLabel>
          )}
          <MultiSelectCombobox
            options={options}
            value={field.value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
          />

          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default MultiSelectComboboxField;
