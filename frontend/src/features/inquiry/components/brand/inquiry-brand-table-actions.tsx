'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { Button } from '@/shared/components/ui/button';
import { Edit, MoreHorizontal, Trash } from 'lucide-react';
import InquiryBrandFormWrapper from './inquiry-brand-form-wrapper';
import { IInquiryBrand } from '../../types/inquiry-brand.schema';
import DeleteInquiryBrand from './delete-inquiry-brand';
import { useState } from 'react';

export default function InquiryBrandTableActions({ brand }: { brand: IInquiryBrand }) {
  const [onEdit, setOnEdit] = useState(false);
  const [onDelete, setOnDelete] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setOnEdit(true)}>
            <Edit />
            ویرایش
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setOnDelete(true)}>
            <Trash />
            حذف
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <InquiryBrandFormWrapper mode="UPDATE" initialData={brand} open={onEdit} onOpen={setOnEdit} />

      <DeleteInquiryBrand brand={brand} open={onDelete} onOpen={setOnDelete} />
    </>
  );
}
