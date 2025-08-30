'use client';

import { Check, ChevronsUpDown } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import type { Path, PathValue, UseFormReturn } from 'react-hook-form';

import { Button } from '@/shared/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/shared/components/ui/command';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover';
import { cn } from '@/shared/lib/utils';

interface IOption {
  value: string;
  label: string;
}

interface IComboboxFieldProps<T extends object> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  options: IOption[];
  isRequired?: boolean;
  disabled?: boolean;
  emptyMessage?: string;
  dir?: 'rtl' | 'ltr';
}

const ComboboxField = <T extends object>({
  form,
  name,
  label,
  placeholder = 'یک گزینه انتخاب کنید',
  options,
  isRequired = false,
  disabled = false,
  emptyMessage = 'نتیجه ای یافت نشد.',
  dir = 'rtl',
}: IComboboxFieldProps<T>) => {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const filteredOptions = useMemo(() => {
    if (!searchValue) return options;

    const lowerSearch = searchValue.toLowerCase();
    return options.filter((option) => option.label.toLowerCase().includes(lowerSearch));
  }, [options, searchValue]);

  const handleSelect = useCallback(
    (selectedValue: string) => {
      form.setValue(name, selectedValue as PathValue<T, Path<T>>);
      setOpen(false);
      setSearchValue('');
    },
    [form, name]
  );

  const handleOpenChange = useCallback((newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      setSearchValue('');
    }
  }, []);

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
          <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className={cn(
                    'justify-between',
                    !field.value && 'text-muted-foreground',
                    dir === 'rtl' ? 'text-right' : 'text-left'
                  )}
                  disabled={disabled}
                  dir={dir}>
                  <span className="max-w-44 truncate sm:max-w-80">
                    {field.value
                      ? filteredOptions.find((option) => option.value === `${field.value}`)?.label
                      : placeholder}
                  </span>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="p-0" dir={dir}>
              <Command>
                <CommandInput
                  value={searchValue}
                  onValueChange={setSearchValue}
                  placeholder={placeholder}
                />
                <CommandList>
                  <CommandEmpty>{emptyMessage}</CommandEmpty>
                  <CommandGroup>
                    {filteredOptions.map((option) => (
                      <CommandItem
                        key={option.value}
                        value={option.label}
                        onSelect={() => handleSelect(option.value)}>
                        <Check
                          className={cn(
                            'mr-2 h-4 w-4',
                            option.value === `${field.value}` ? 'opacity-100' : 'opacity-0'
                          )}
                        />
                        {option.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default ComboboxField;
