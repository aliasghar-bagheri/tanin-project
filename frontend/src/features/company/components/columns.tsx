'use client';

import Link from 'next/link';
import { Badge } from '@/shared/components/ui/badge';
import { toLocalDateString, toPersianCompanyRole } from '@/shared/lib/utils';
import { ColumnDef } from '@tanstack/react-table';
import NumericalValue from '@/shared/components/ui/numerical-value';
import CompanyTableActions from '@/features/company/components/company-row-actions';
import { ICompany, ICompanyInquiry } from '../types';
import InquiryTableActions from '@/features/inquiry/components/inquiry-table-actions';
import InquiryStatusChanger from '@/features/inquiry/components/inquiry-status-changer';

export const tableColumnAllCompanies: ColumnDef<ICompany>[] = [
  {
    accessorKey: 'name',
    header: 'نام شرکت',
    cell: ({ row }) => <Link href={`/companies/${row.original.id}`}>{row.original.name}</Link>,
  },
  {
    accessorKey: 'created_at',
    header: 'تاریخ ثبت‌نام',
    cell: ({ row }) => <p>{toLocalDateString(row.original.created_at)}</p>,
  },
  {
    accessorKey: 'inquiries_count',
    header: 'تعداد مناقصات',
    cell: ({ row }) => <NumericalValue value={row.original.inquiries_count} />,
  },
  {
    accessorKey: 'type',
    header: 'جایگاه کاربر',
    cell: ({ row }) => <Badge variant="outline">{toPersianCompanyRole(row.original.type)}</Badge>,
  },
  {
    id: 'actions',
    header: 'عملیات',
    cell: ({ row }) => <CompanyTableActions id={row.original.id} name={row.original.name} />,
  },
];

export const companyInquiryColumns: ColumnDef<ICompanyInquiry>[] = [
  {
    accessorKey: 'number',
    header: 'شماره استعلام',
    cell: ({ row }) => <Link href={`/inquiry/${row.original.id}`}>{row.original.number}</Link>,
  },
  {
    accessorKey: 'status',
    header: 'آخرین وضعیت',
    cell: ({ row }) => (
      <InquiryStatusChanger inquiryId={row.original.id} status={row.original.status} />
    ),
  },
  {
    accessorKey: 'created_at',
    header: 'تاریخ ایجاد',
    cell: ({ row }) => <p>{toLocalDateString(row.original.created_at)}</p>,
  },
  {
    accessorKey: 'expire_date_time',
    header: 'تاریخ پایان استعلام',
    cell: ({ row }) => <p>{toLocalDateString(row.original.expire_date_time)}</p>,
  },
  {
    id: 'actions',
    header: 'عملیات',
    cell: ({ row }) => (
      <InquiryTableActions inquiryId={row.original.id} inquiryNumber={row.original.number} />
    ),
  },
];
