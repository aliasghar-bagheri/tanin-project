'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { Button } from '@/shared/components/ui/button';
import { MoreHorizontal, Pencil, Trash } from 'lucide-react';
import InquiryCategoryFormWrapper from './inquiry-category-wrapper';
import DeleteInquiryCategory from './delete-inquiry-category';
import { IInquiryCategory } from '../../types/inquiry-category.schema';
import { useState } from 'react';

export default function InquiryCategoryTableActions({ category }: { category: IInquiryCategory }) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setOpenEdit(true)}>
            <Pencil />
            ویرایش
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setOpenDelete(true)}>
            <Trash />
            حذف
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <InquiryCategoryFormWrapper
        mode="UPDATE"
        initialData={category}
        open={openEdit}
        onOpen={setOpenEdit}
        trigger={null}
      />

      <DeleteInquiryCategory
        open={openDelete}
        setOpen={setOpenDelete}
        category={category}
        trigger={null}
      />
    </>
  );
}
