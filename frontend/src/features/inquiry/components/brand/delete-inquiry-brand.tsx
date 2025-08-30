'use client';

import { handleError } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import { Dispatch, ReactNode, SetStateAction } from 'react';
import { toast } from 'sonner';
import DeleteAlertDialog from '@/shared/components/ui/delete-alert-dialog';
import { useDeleteInquiryBrand } from '../../hooks/useInquiryBrand';
import { IInquiryBrand } from '../../types/inquiry-brand.schema';

interface I_DeleteInquiryBrandProps {
  brand: IInquiryBrand;
  trigger?: ReactNode;
  open: boolean;
  onOpen: Dispatch<SetStateAction<boolean>>;
}

export default function DeleteInquiryBrand({
  brand,
  trigger,
  open,
  onOpen,
}: I_DeleteInquiryBrandProps) {
  const { mutateAsync: deleteInquiryBrand, isPending: isDeleting } = useDeleteInquiryBrand();

  const router = useRouter();

  const handleDeleteInquiryBrand = async (brandId: number | string) => {
    try {
      const { message } = await deleteInquiryBrand(brandId);
      toast.success(message);
      onOpen(false);
      router.refresh();
    } catch (error: unknown) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
    }
  };

  return (
    <DeleteAlertDialog
      open={open}
      onOpen={onOpen}
      title={`حذف برند با نام ${brand.name}`}
      description="آیا از انجام عملیات اطمینان دارید؟"
      trigger={trigger}
      onConfirm={() => handleDeleteInquiryBrand(brand.id)}
      isDeleting={isDeleting}
    />
  );
}
