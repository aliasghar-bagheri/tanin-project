'use client';

import UserTableActions from '@/features/users/components/user-table-actions';
import { ColumnDef } from '@tanstack/react-table';
import { toLocalDateString, toPersianUserRole } from '@/shared/lib/utils';
import { IUser } from '@/shared/types';
import Link from 'next/link';

export const userColumns: ColumnDef<IUser>[] = [
  {
    accessorKey: 'name',
    header: 'نام کاربر',
    cell: ({ row }) => <Link href={`/users/${row.original.id}`}>{row.original.name}</Link>,
  },
  {
    accessorKey: 'roles',
    header: 'نقش کاربر',
    cell: ({ row }) => <p>{toPersianUserRole(row.original.roles)}</p>,
  },
  {
    accessorKey: 'phone',
    header: 'شماره تماس',
  },
  {
    accessorKey: 'working_hour',
    header: 'نوع همکاری',
    cell: ({ row }) => <p>{row.original.working_hour}</p>,
  },
  {
    accessorKey: 'created_at',
    header: 'تاریخ ثبت‌نام',
    cell: ({ row }) => <p>{toLocalDateString(row.original.created_at)}</p>,
  },
  {
    id: 'actions',
    header: 'عملیات',
    cell: ({ row }) => <UserTableActions user={row.original} />,
  },
];
