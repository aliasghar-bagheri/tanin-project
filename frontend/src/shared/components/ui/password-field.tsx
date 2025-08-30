'use client';

import { Path, UseFormReturn } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from './form';
import { Input } from './input';
import { Button } from './button';
import { cn } from '@/shared/lib/utils';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useState } from 'react';

interface PasswordFieldProps<T extends object> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  dir?: 'rtl' | 'ltr';
}

const PasswordField = <T extends object>({
  form,
  name,
  label,
  placeholder,
  readOnly = false,
  disabled = false,
  dir = 'rtl',
}: PasswordFieldProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormField
      name={name}
      control={form.control}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <div className="relative">
              <Input
                {...field}
                placeholder={placeholder}
                disabled={disabled}
                type={showPassword ? 'text' : 'password'}
                dir={dir}
                readOnly={readOnly}
              />
              <Button
                variant="ghost"
                type="button"
                size="icon"
                onClick={() => setShowPassword(prevShowPassword => !prevShowPassword)}
                className={cn(
                  'absolute top-1/2 -translate-y-1/2',
                  dir === 'rtl' ? 'left-0' : 'right-0'
                )}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </Button>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default PasswordField;
