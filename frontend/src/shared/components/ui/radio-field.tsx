'use client';

import { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel } from './form';
import { RadioGroup, RadioGroupItem } from './radio-group';

interface IRadioOption {
  value: string;
  label: string;
}

type IRadioFieldProps<T extends FieldValues> = {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  options: IRadioOption[];
  disabled?: boolean;
};

const RadioField = <T extends FieldValues>({
  form,
  name,
  label,
  options,
  disabled = false,
}: IRadioFieldProps<T>) => {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col items-start">
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <RadioGroup
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              className="flex gap-5"
              disabled={disabled}>
              {options.map((option) => (
                <FormItem key={option.value} className="flex items-center gap-x-3">
                  <RadioGroupItem value={option.value} id={`${name}-${option.value}`} />
                  <FormLabel htmlFor={`${name}-${option.value}`} className="cursor-pointer">
                    {option.label}
                  </FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
        </FormItem>
      )}
    />
  );
};

export default RadioField;
