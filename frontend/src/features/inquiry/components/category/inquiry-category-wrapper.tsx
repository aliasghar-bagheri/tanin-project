'use client';

import { Dispatch, SetStateAction } from 'react';
import FormDialog from '@/shared/components/ui/form-dialog';
import { IInquiryCategory, InquiryCategoryFormData } from '../../types/inquiry-category.schema';
import InquiryCategoryForm from '../../form/inquiry-category-form';
import { handleError } from '@/shared/lib/utils';
import { toast } from 'sonner';
import { useCreateInquiryCategory, useUpdateInquiryCategory } from '../../hooks/useInquiryCategory';
import { useRouter } from 'next/navigation';

type T_CreateInquiryCategoryWrapper =
  | {
      mode: 'CREATE';
      trigger: React.ReactNode;
      open: boolean;
      onOpen: Dispatch<SetStateAction<boolean>>;
    }
  | {
      mode: 'UPDATE';
      initialData: IInquiryCategory;
      trigger: React.ReactNode;
      open: boolean;
      onOpen: Dispatch<SetStateAction<boolean>>;
    };

export default function InquiryCategoryFormWrapper(props: T_CreateInquiryCategoryWrapper) {
  const router = useRouter();

  const { mutateAsync: createInquiryCategory, isPending: isCreating } = useCreateInquiryCategory();

  const { mutateAsync: editInquiryCategory, isPending: isEditing } = useUpdateInquiryCategory();

  const isUpdate = props.mode === 'UPDATE';

  const onSubmit = async (values: InquiryCategoryFormData) => {
    try {
      const { message } = isUpdate
        ? await editInquiryCategory({ id: props.initialData.id, data: values })
        : await createInquiryCategory(values);

      toast.success(message);
      props.onOpen(false);
      router.refresh();
    } catch (error) {
      console.log(error);
      const message = handleError(error);
      toast.error(message);
    }
  };

  return (
    <FormDialog
      open={props.open}
      onOpen={props.onOpen}
      trigger={props.trigger}
      title={
        props.mode === 'CREATE'
          ? 'ایجاد دسته بندی استعلام'
          : `بروز رسانی دسته بندی ${props.initialData.name}`
      }
      form={
        isUpdate ? (
          <InquiryCategoryForm
            mode={props.mode}
            onSubmit={onSubmit}
            isSubmitting={isEditing}
            initialData={props.initialData}
          />
        ) : (
          <InquiryCategoryForm mode={props.mode} onSubmit={onSubmit} isSubmitting={isCreating} />
        )
      }
    />
  );
}
