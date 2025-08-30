'use client';

import { Check, ChevronsUpDown } from 'lucide-react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/shared/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover';
import { useMemo, useState } from 'react';

interface ComboboxProps {
  options?: { value: string | number; label: string }[];
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  onChange?: (selectValue: string | number) => void;
}

export function Combobox({
  options = [],
  placeholder = '',
  disabled = false,
  value,
  onChange,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedItem = useMemo(
    () => options.find((option) => option.value === value),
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
          className="w-full justify-between truncate"
          disabled={disabled}>
          <span className="max-w-44 truncate sm:max-w-80">
            {selectedItem ? selectedItem.label : placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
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
                  key={option.value}
                  value={option.label}
                  onSelect={() => {
                    setSearchTerm('');
                    if (onChange) onChange(option.value);
                  }}>
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4',
                      value === option.value ? 'opacity-100' : 'opacity-0'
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
