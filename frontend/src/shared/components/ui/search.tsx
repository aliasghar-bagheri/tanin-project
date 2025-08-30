'use client';

import { SearchIcon } from 'lucide-react';
import { Input } from './input';
import { cn } from '@/shared/lib/utils';
import { ChangeEvent, forwardRef, InputHTMLAttributes } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Label } from './label';
import { debounce } from '@/shared/utils/debounce';

interface SearchProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Search = forwardRef<HTMLInputElement, SearchProps>(
  ({ className, name = 'search', label, placeholder, ...props }, ref) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const router = useRouter();

    const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
      const searchValue = event.target.value;

      const newParams = new URLSearchParams(searchParams);

      newParams.set('page', '1');

      if (searchValue) {
        newParams.set(name, searchValue);
      } else {
        newParams.delete(name);
      }

      router.push(`${pathname}?${newParams.toString()}`);
    };

    return (
      <div className="flex flex-col gap-3">
        {label && <Label>{label}</Label>}
        <div className={cn('relative', className)}>
          <SearchIcon className="size-5 absolute top-1/2 -translate-y-1/2 right-2 stroke-muted-foreground" />
          <Input
            {...props}
            ref={ref}
            className="pr-8"
            name={name}
            onChange={debounce(handleSearch, 500)}
            placeholder={placeholder}
            type="text"
            defaultValue={searchParams.get(name) || ''}
          />
        </div>
      </div>
    );
  }
);

Search.displayName = 'Search';

export default Search;
