'use client';

import { Check, ChevronsUpDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from './button';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command';
import { cn } from '@/shared/lib/utils';

interface IMultiSelectComboboxOption {
  value: string | number;
  label: string;
}

interface IMultiSelectComboboxProps {
  options?: IMultiSelectComboboxOption[];
  placeholder?: string;
  value?: string[];
  disabled?: boolean;
  onChange?: (selectValue: string[]) => void;
}

export function MultiSelectCombobox({
  options = [],
  placeholder = '',
  disabled = false,
  value,
  onChange,
}: IMultiSelectComboboxProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedItems = useMemo(
    () => options.filter((option) => value?.some((v) => v.toString() === option.value.toString())),
    [options, value]
  );

  const filteredOptions = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(searchTerm.toLowerCase())),
    [options, searchTerm]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="flex max-w-full items-center justify-between gap-x-2"
          disabled={disabled}>
          <span className="max-w-44 truncate sm:max-w-80">
            {selectedItems.length > 0
              ? selectedItems.map((item) => item.label).join(', ')
              : placeholder}
          </span>
          <ChevronsUpDown className="mr-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput
            className="w-full"
            placeholder={placeholder}
            value={searchTerm}
            onValueChange={(text) => setSearchTerm(text)}
            disabled={disabled}
          />
          <CommandList>
            {filteredOptions.length === 0 ? <CommandEmpty>نتیجه‌ای یافت نشد</CommandEmpty> : null}
            <CommandGroup>
              {filteredOptions.map((option) => (
                <CommandItem
                  className="cursor-pointer"
                  key={option.value}
                  value={option.label}
                  onSelect={() => {
                    setSearchTerm('');
                    if (onChange) {
                      if (value?.some((v) => v.toString() === option.value.toString())) {
                        onChange(value?.filter((v) => v.toString() !== option.value.toString()));
                      } else {
                        onChange([...(value || []), option.value.toString()]);
                      }
                    }
                  }}>
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4 hover:text-white',
                      value?.some((v) => v.toString() === option.value.toString())
                        ? 'opacity-100'
                        : 'opacity-0'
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
  );
}
