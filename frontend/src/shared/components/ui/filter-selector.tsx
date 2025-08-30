"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { useState } from "react";

interface Option {
  label: string;
  value: string;
}

interface I_FilterSelectorProps {
  options: Option[];
  name: string;
  placeholder: string;
}

export default function FilterSelector({ name, placeholder, options }: I_FilterSelectorProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(searchParams.get(name) || "");

  const router = useRouter();

  const handleValueChange = (optionValue: string) => {
    setValue(optionValue);

    const newParams = new URLSearchParams(searchParams);

    if (optionValue) {
      newParams.set(name, optionValue);
    } else {
      newParams.delete(name);
    }

    router.push(`${pathname}?${newParams.toString()}`);
  };

  return (
    <Select name={name} value={value} onValueChange={handleValueChange}>
      <SelectTrigger className="w-auto">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map(option => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
