'use client';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import { FieldPath, FieldValues, UseFormReturn } from 'react-hook-form';

interface IOption {
  value: string;
  label: string;
}

interface ISelectFieldProps<TFieldValues extends FieldValues> {
  form: UseFormReturn<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  placeholder?: string;
  options: IOption[];
  isRequired?: boolean;
  disabled?: boolean;
  dir?: 'rtl' | 'ltr';
}

const SelectField = <TFieldValues extends FieldValues>({
  form,
  name,
  label,
  placeholder = 'یک گزینه انتخاب کنید',
  options,
  isRequired = false,
  disabled = false,
  dir = 'rtl',
}: ISelectFieldProps<TFieldValues>) => {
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
          <Select
            disabled={disabled}
            onValueChange={field.onChange}
            defaultValue={field.value}
            value={field.value}>
            <FormControl className="w-full">
              <SelectTrigger dir={dir}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent dir={dir}>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default SelectField;
