import { ColumnDef } from '@tanstack/react-table';
import { Skeleton } from './skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';

interface DataTableSkeletonProps<T> {
  columns: ColumnDef<T>[] | null;
  rows?: number;
}

const DataTableSkeleton = <T,>({ columns, rows = 5 }: DataTableSkeletonProps<T>) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns &&
            columns.length > 0 &&
            columns.map((col, index) => (
              <TableHead key={index} className="px-2 py-3">
                {col.header?.toString()}
              </TableHead>
            ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {columns &&
              columns.length > 0 &&
              columns.map((_, colIndex) => (
                <TableCell key={colIndex} className="px-2 py-3">
                  <Skeleton className="h-10 w-full" />
                </TableCell>
              ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default DataTableSkeleton;
