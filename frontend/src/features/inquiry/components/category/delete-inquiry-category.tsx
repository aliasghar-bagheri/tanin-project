'use client';

import { handleError } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction } from 'react';
import { toast } from 'sonner';
import { IInquiryCategory } from '../../types/inquiry-category.schema';
import DeleteAlertDialog from '@/shared/components/ui/delete-alert-dialog';
import { useDeleteInquiryCategory } from '../../hooks/useInquiryCategory';

interface I_DeleteInquiryCategoryProps {
  category: IInquiryCategory;
  trigger: React.ReactNode;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function DeleteInquiryCategory({
  category,
  trigger,
  open,
  setOpen,
}: I_DeleteInquiryCategoryProps) {
  const { mutateAsync: deleteInquiryCategory, isPending: isDeleting } = useDeleteInquiryCategory();

  const router = useRouter();

  const handleDeleteInquiryCategory = async (categoryId: number | string) => {
    try {
      const { message } = await deleteInquiryCategory(categoryId);
      toast.success(message);
      setOpen(false);
      router.refresh();
    } catch (error: unknown) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
    }
  };

  return (
    <DeleteAlertDialog
      open={open}
      onOpen={setOpen}
      title={`حذف دسته بندی با نام ${category.name}`}
      description="آیا از انجام عملیات اطمینان دارید؟"
      trigger={trigger}
      onConfirm={() => handleDeleteInquiryCategory(category.id)}
      isDeleting={isDeleting}
    />
  );
}
