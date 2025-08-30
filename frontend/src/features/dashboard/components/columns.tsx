'use client';

import Link from 'next/link';
import { toLocalDateString, toPersianInquiryStatus } from '@/shared/lib/utils';
import { Badge } from '@/shared/components/ui/badge';

import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { EllipsisVerticalIcon, UserRoundIcon } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';
import WorkingHoursTable from './working-hours-table';
import { IInquiry, InquiryStatus } from '@/shared/types';

interface I_RecentUsersData {
  id: number;
  name: string;
  count_inquer: string;
  working_hour: string;
}
interface IUserWorkingHoursData {
  date: string;
  login_time: string;
  logout_time: string;
  duration: string;
}

export const recentUsersColumns: ColumnDef<I_RecentUsersData>[] = [
  {
    accessorKey: 'name',
    header: 'نام کاربر',
    cell: ({ row }) => <Link href={`/users/${row.original.id}`}>{row.original.name}</Link>,
  },
  {
    accessorKey: 'count_inquer',
    header: 'تعداد استعلامات',
  },
  {
    accessorKey: 'working_hour',
    header: 'ساعت کاری',
  },
  {
    id: 'actions',
    header: 'عملیات',
    cell: ({ row }) => (
      <DropdownMenu dir="rtl">
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <EllipsisVerticalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            <WorkingHoursTable userId={row.original.id} />
          </DropdownMenuItem>
          <Link href={`/users/${row.original.id}`}>
            <DropdownMenuItem>
              <UserRoundIcon />
              پروفایل
            </DropdownMenuItem>
          </Link>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

export const workingHoursColumns: ColumnDef<IUserWorkingHoursData>[] = [
  {
    accessorKey: 'date',
    header: 'تاریخ',
    cell: ({ row }) => <p>{toLocalDateString(row.original.date)}</p>,
  },
  {
    accessorKey: 'login_time',
    header: 'ساعت ورود',
    cell: ({ row }) => (
      <p>
        {row.original.login_time
          ? toLocalDateString(row.original.login_time, {
              hour: '2-digit',
              minute: '2-digit',
            })
          : 'خالی'}
      </p>
    ),
  },
  {
    accessorKey: 'logout_time',
    header: 'ساعت خروج',
    cell: ({ row }) => (
      <p>
        {row.original.logout_time
          ? toLocalDateString(row.original.logout_time, {
              hour: '2-digit',
              minute: '2-digit',
            })
          : 'خالی'}
      </p>
    ),
  },
  {
    accessorKey: 'duration',
    header: 'جمع ساعت کاری',
    cell: ({ row }) => <p>{row.original.duration ?? 'خالی'}</p>,
  },
];

export const recentInquiriesColumns: ColumnDef<IInquiry>[] = [
  {
    accessorKey: 'company_name',
    header: 'نام شرکت',
    cell: ({ row }) => (
      <Link href={`/inquiry/${row.original.id}`}>{row.original.company_name}</Link>
    ),
  },
  {
    accessorKey: 'number',
    header: 'شماره استعلام',
  },
  {
    accessorKey: 'status',
    header: 'آخرین وضعیت',
    cell: ({ row }) => {
      const status = row.original.status;
      return (
        <Badge
          variant={
            status === InquiryStatus.purchased
              ? 'success'
              : status === InquiryStatus.under_review
              ? 'warning'
              : status === InquiryStatus.confirmed
              ? 'secondary'
              : 'destructive'
          }>
          {toPersianInquiryStatus(row.original.status)}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'created_at',
    header: 'تاریخ شروع',
    cell: ({ row }) => <p>{toLocalDateString(row.original.created_at)}</p>,
  },
  {
    accessorKey: 'expire_date_time',
    header: 'تاریخ پایان استعلام',
    cell: ({ row }) => <p>{toLocalDateString(row.original.expire_date_time)}</p>,
  },
];
