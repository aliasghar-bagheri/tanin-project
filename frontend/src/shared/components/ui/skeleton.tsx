import { cn } from '@/shared/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';
import { memo } from 'react';

interface SkeletonProps {
  count?: number;
  className?: string;
  containerClassName?: string;
}

const Skeleton = memo(({ count = 1, className = '', containerClassName = '' }: SkeletonProps) => {
  return (
    <div className={cn('rounded-lg overflow-hidden', containerClassName)}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={cn('rounded relative bg-gray-200 overflow-hidden animate-pulse', className)}
        />
      ))}
    </div>
  );
});

Skeleton.displayName = 'Skeleton';

const SidebarSkeleton = memo(() => {
  return (
    <div className="h-full flex flex-col gap-y-5">
      <div className="w-28 h-24 rounded bg-gray-300 skeleton-wave relative overflow-hidden mx-auto" />
      <div className="w-24 h-24 rounded-full bg-gray-300 skeleton-wave relative overflow-hidden mx-auto" />
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="p-5 rounded-lg bg-gray-300 skeleton-wave relative overflow-hidden"
        />
      ))}
    </div>
  );
});

SidebarSkeleton.displayName = 'SidebarSkeleton';

const CardSkeleton = memo(({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'overflow-hidden h-24 rounded-xl bg-gray-100 p-2 shadow-sm skeleton-wave',
        className
      )}
    />
  );
});

CardSkeleton.displayName = 'CardSkeleton';

const CardsSkeleton = memo(() => {
  return Array.from({
    length: 5,
  }).map((_, index) => <CardSkeleton key={index} />);
});

CardsSkeleton.displayName = 'CardsSkeleton';

const SkeletonTable = memo(() => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">
            <Skeleton className="h-4 w-[100px]" />
          </TableHead>
          <TableHead>
            <Skeleton className="h-4 w-[100px]" />
          </TableHead>
          <TableHead>
            <Skeleton className="h-4 w-[100px]" />
          </TableHead>
          <TableHead className="text-right">
            <Skeleton className="h-4 w-[100px]" />
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>
            <Skeleton className="h-4 w-[100px]" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-4 w-[100px]" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-4 w-[100px]" />
          </TableCell>
          <TableCell className="text-right">
            <Skeleton className="h-4 w-[100px]" />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
});

SkeletonTable.displayName = 'SkeletonTable';

export { Skeleton, SidebarSkeleton, CardSkeleton, CardsSkeleton, SkeletonTable };
