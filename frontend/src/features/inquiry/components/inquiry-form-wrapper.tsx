'use client';

import { IInquiry } from '@/shared/types';
import React from 'react';
import { InquiryFormData } from '../types/inquiry.schema';
import { useCreateNewInquiry, useEditInquiry } from '../hooks/useInquiry';
import { toast } from 'sonner';
import { handleError } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import InquiryForm from '../form/inquiry-form';

type T_InquiryFormWrapperProps =
  | {
      mode: 'CREATE';
    }
  | {
      mode: 'UPDATE';
      initialData: IInquiry;
    };

export default function InquiryFormWrapper(props: T_InquiryFormWrapperProps) {
  const { mutateAsync: createNewInquiry, isPending: isCreating } = useCreateNewInquiry();
  const { mutateAsync: editInquiry, isPending: isEditing } = useEditInquiry();

  const router = useRouter();

  const onSubmit = async (values: InquiryFormData) => {
    try {
      const processedInquiryFiles = values.inquiry_file?.map((file) => {
        if (file instanceof File) {
          return file;
        }
        if (typeof file === 'object' && 'path' in file) {
          return file.path;
        }
        return file;
      });

      const processedCommodity = values.commodity.map((commodity) => ({
        ...commodity,
        file_commodity: commodity.file_commodity?.map((file) => {
          if (file instanceof File) {
            return file;
          }
          if (typeof file === 'object' && 'path' in file) {
            return file.path;
          }
          return file;
        }),
      }));

      const processedValues = {
        ...values,
        inquiry_file: processedInquiryFiles,
        commodity: processedCommodity,
      } as InquiryFormData;

      const { message } =
        props.mode === 'UPDATE'
          ? await editInquiry({ inquiryData: processedValues, inquiryId: props.initialData.id })
          : await createNewInquiry(processedValues);

      toast.success(message);
      router.push('/inquiries');
    } catch (error: unknown) {
      console.log(error);
      const errorMsg = handleError(error);
      toast.error(errorMsg);
    }
  };

  if (props.mode === 'CREATE') {
    return <InquiryForm mode="CREATE" onSubmit={onSubmit} isSubmitting={isCreating} />;
  }

  return (
    <InquiryForm
      mode="UPDATE"
      initialData={props.initialData}
      onSubmit={onSubmit}
      isSubmitting={isEditing}
    />
  );
}
