'use client';

import Link from 'next/link';
import { toLocalDateString } from '@/shared/lib/utils';
import InquiryStatusChanger from './inquiry-status-changer';
import InquiryTableActions from './inquiry-table-actions';
import { ColumnDef } from '@tanstack/react-table';
import InquiryCategoryTableActions from './category/inquiry-category-table-actions';
import { IInquiryCategory } from '../types/inquiry-category.schema';
import { Badge } from '@/shared/components/ui/badge';
import { IInquiryBrand } from '../types/inquiry-brand.schema';
import InquiryBrandTableActions from './brand/inquiry-brand-table-actions';
import { IUserInquiry } from '../types/inquiry.schema';

export const inquiriesColumns: ColumnDef<IUserInquiry>[] = [
  {
    accessorKey: 'company_name',
    header: 'نام شرکت',
    cell: ({ row }) => (
      <Link href={`/inquiries/${row.original.id}`}>{row.original.company_name}</Link>
    ),
  },
  {
    accessorKey: 'number',
    header: 'شماره استعلام',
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
    header: 'تاریخ شروع',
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

// export const proformaInvoiceColumns: ColumnDef<IProformaInvoice>[] = [
//   {
//     accessorKey: 'commodity_code',
//     header: 'شناسه کالا',
//   },
//   {
//     accessorKey: 'count',
//     header: 'تعداد',
//     cell: ({ row }) => <NumericalValue value={row.original.count} />,
//   },
//   {
//     accessorKey: 'unit',
//     header: 'واحد',
//   },
//   {
//     accessorKey: 'discount_amount',
//     header: 'مبلغ تخفیف',
//     cell: ({ row }) => <NumericalValue value={row.original.discount_amount} />,
//   },
//   {
//     accessorKey: 'final_amount',
//     header: 'جمع مبلغ کل',
//     cell: ({ row }) => <NumericalValue value={row.original.final_amount} />,
//   },
//   {
//     accessorKey: 'created_at',
//     header: 'تاریخ',
//     cell: ({ row }) => <p>{toLocalDateString(row.original.created_at)}</p>,
//   },
//   {
//     id: 'actions',
//     header: 'عملیات',
//     cell: () => <ProformaInvoiceTableAction />,
//   },
// ];

export const inquiryCategoriesColumns: ColumnDef<IInquiryCategory>[] = [
  { accessorKey: 'name', header: 'نام دسته بندی' },
  { accessorKey: 'description', header: 'توضیحات' },
  {
    accessorKey: 'status',
    header: 'وضعیت',
    cell: ({ row }) => {
      const isActive = row.original.status === 'active';
      return (
        <Badge variant={isActive ? 'success' : 'destructive'}>
          {isActive ? 'فعال' : 'غیرفعال'}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: 'عملیات',
    cell: ({ row }) => <InquiryCategoryTableActions category={row.original} />,
  },
];

export const inquiryBrandColumns: ColumnDef<IInquiryBrand>[] = [
  { accessorKey: 'name', header: 'نام برند' },
  { accessorKey: 'description', header: 'توضیحات' },
  {
    accessorKey: 'status',
    header: 'وضعیت',
    cell: ({ row }) => {
      const isActive = row.original.status === 'active';
      return (
        <Badge variant={isActive ? 'success' : 'destructive'}>
          {isActive ? 'فعال' : 'غیرفعال'}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    header: 'عملیات',
    cell: ({ row }) => <InquiryBrandTableActions brand={row.original} />,
  },
];
