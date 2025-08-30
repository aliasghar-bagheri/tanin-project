'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

import clsx from 'clsx';
import { ReactNode } from 'react';
import { generatePaginationPage } from '@/shared/lib/utils';
import { Button } from './button';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';

type TPaginationPosition = 'first' | 'last' | 'middle' | 'single';

interface PaginationNumberProps {
  page: ReactNode;
  href: string;
  isActive: boolean;
  position?: TPaginationPosition;
}

interface IPaginationArrowProps {
  direction: 'right' | 'left';
  href: string;
  isDisabled: boolean;
  isHidden?: boolean;
}

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const createPageUrl = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const allPages = generatePaginationPage(currentPage, totalPages);

  return (
    <div className="inline-flex items-center py-5">
      <PaginationArrow
        direction="left"
        href={createPageUrl(currentPage + 1)}
        isDisabled={currentPage >= totalPages}
        isHidden={totalPages <= 1}
      />
      <div
        className="flex -space-x-px"
        dir="ltr"
      >
        {allPages.map((page, index) => {
          let position: TPaginationPosition = 'first';
          if (index === 0) position = 'first';
          if (index === allPages.length - 1) position = 'last';
          if (allPages.length === 1) position = 'single';
          if (page === '...') position = 'middle';
          return (
            <PaginationNumber
              key={`${page}-${index}`}
              href={createPageUrl(page)}
              page={page}
              position={position}
              isActive={currentPage === page}
            />
          );
        })}
      </div>
      <PaginationArrow
        direction="right"
        href={createPageUrl(currentPage - 1)}
        isDisabled={currentPage <= 1}
        isHidden={totalPages <= 1}
      />
    </div>
  );
}

function PaginationNumber({ page, href, isActive, position }: PaginationNumberProps) {
  const className = clsx('px-4 mx-1.5 text-xs w-7 h-9', {
    'bg-primary text-white disabled:opacity-100': isActive,
  });
  return isActive || position === 'middle' ? (
    <Button
      size="icon"
      className={className}
      variant={isActive ? 'default' : 'secondary'}
      disabled
    >
      {page}
    </Button>
  ) : (
    <Link href={href}>
      <Button
        size="icon"
        className={className}
        variant={isActive ? 'default' : 'secondary'}
      >
        {page}
      </Button>
    </Link>
  );
}

function PaginationArrow({ direction, href, isDisabled, isHidden }: IPaginationArrowProps) {
  const className = clsx('w-7 h-9', {
    'ml-2 md:ml-4': direction === 'left',
    'mr-2 md:mr-4': direction === 'right',
  });

  const Icon = direction === 'right' ? <ArrowLeftIcon /> : <ArrowRightIcon />;

  return !isHidden ? (
    isDisabled ? (
      <Button
        size="icon"
        className={className}
        variant="ghost"
        disabled
      >
        {Icon}
      </Button>
    ) : (
      <Link href={href}>
        <Button
          size="icon"
          className={className}
          variant="ghost"
        >
          {Icon}
        </Button>
      </Link>
    )
  ) : null;
}
