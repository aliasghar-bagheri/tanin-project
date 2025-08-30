"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

export default function LimitSelector({
  name = "limit",
  options = [10, 20, 30],
}: {
  name: string;
  options?: number[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const limit = searchParams.get(name) || options[0].toString();

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set(name, value);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Select name={name} onValueChange={handleChange} value={limit}>
      <SelectTrigger className="w-auto">
        <SelectValue>تعداد نمایش</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((option, index) => (
          <SelectItem key={index} value={option.toString()}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
