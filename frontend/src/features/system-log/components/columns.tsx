'use client';

import { ColumnDef } from '@tanstack/react-table';

import { ISystemLog } from '@/shared/types';
import { toLocalDateString } from '@/shared/lib/utils';

export const systemLogsColumns: ColumnDef<ISystemLog>[] = [
  {
    accessorKey: 'user_name',
    header: 'نام کاربر',
  },
  {
    accessorKey: 'inquiry_number',
    header: 'شماره استعلام',
    cell: ({ row }) => <p>{row.original.inquiry_number || 'خالی'}</p>,
  },
  {
    accessorKey: 'type',
    header: 'نوع عملیات',
    cell: ({ row }) => <p>{row.original.type || 'خالی'}</p>,
  },
  {
    accessorKey: 'description',
    header: 'توضیحات',
    cell: ({ row }) => <p>{row.original.description || 'خالی'}</p>,
  },
  {
    accessorKey: 'created_at',
    header: 'تاریخ',
    cell: ({ row }) => (
      <p>{toLocalDateString(row.original.created_at, { hour: '2-digit', minute: '2-digit' })}</p>
    ),
  },
];
