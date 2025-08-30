'use client';

import { Dispatch, ReactNode, SetStateAction } from 'react';
import FormDialog from '@/shared/components/ui/form-dialog';
import { handleError } from '@/shared/lib/utils';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import InquiryBrandForm from '../../form/inquiry-brand-form';
import { useCreateInquiryBrand, useUpdateInquiryBrand } from '../../hooks/useInquiryBrand';
import { IInquiryBrand, InquiryBrandFormData } from '../../types/inquiry-brand.schema';

type T_CreateInquiryBrandWrapper =
  | {
      mode: 'CREATE';
      trigger?: ReactNode;
      open: boolean;
      onOpen: Dispatch<SetStateAction<boolean>>;
    }
  | {
      mode: 'UPDATE';
      initialData: IInquiryBrand;
      trigger?: ReactNode;
      open: boolean;
      onOpen: Dispatch<SetStateAction<boolean>>;
    };

export default function InquiryBrandFormWrapper(props: T_CreateInquiryBrandWrapper) {
  const router = useRouter();

  const { mutateAsync: createInquiryBrand, isPending: isCreating } = useCreateInquiryBrand();
  const { mutateAsync: editInquiryBrand, isPending: isEditing } = useUpdateInquiryBrand();

  const isUpdate = props.mode === 'UPDATE';

  const onSubmit = async (values: InquiryBrandFormData) => {
    try {
      const { message } = isUpdate
        ? await editInquiryBrand({ id: props.initialData.id, data: values })
        : await createInquiryBrand(values);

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
        props.mode === 'CREATE' ? 'ایجاد برند استعلام' : `بروز رسانی برند ${props.initialData.name}`
      }
      form={
        isUpdate ? (
          <InquiryBrandForm
            mode={props.mode}
            onSubmit={onSubmit}
            isSubmitting={isEditing}
            initialData={props.initialData}
          />
        ) : (
          <InquiryBrandForm mode={props.mode} onSubmit={onSubmit} isSubmitting={isCreating} />
        )
      }
    />
  );
}
