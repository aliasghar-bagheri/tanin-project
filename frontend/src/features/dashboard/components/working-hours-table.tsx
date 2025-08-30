'use client';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/components/ui/alert-dialog';
import { Clock4Icon, LoaderIcon } from 'lucide-react';
import { workingHoursColumns } from './columns';
import { ScrollArea } from '@/shared/components/ui/scroll-area';
import { useGetUserWorkingHours } from '../hooks/use-dashboard';
import { DataTable } from '@/shared/components/ui/data-table';

export default function WorkingHoursTable({ userId }: { userId: string | number }) {
  const { data, isPending } = useGetUserWorkingHours(userId);

  return (
    <AlertDialog>
      <AlertDialogTrigger className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        <Clock4Icon />
        جزئیات ساعت کاری
      </AlertDialogTrigger>
      <AlertDialogContent className="max-w-xl" onClick={(e) => e.stopPropagation()}>
        <AlertDialogTitle className="mx-auto">ساعت کاری</AlertDialogTitle>
        <div className="w-full space-y-2">
          <ScrollArea className="max-h-96 overflow-y-auto">
            {isPending ? (
              <LoaderIcon className="animate-spin" />
            ) : (
              <DataTable columns={workingHoursColumns} data={data} />
            )}
          </ScrollArea>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
