'use client';

import { toast } from 'sonner';
import { ProductAnswerFormData } from '../types/inquiry-product.schema';
import { handleError } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import ProductAnswerForm from '../form/product-answer-form';
import { useCreateNewProductAnswer, useEditProductAnswer } from '../hooks/useInquiryProduct';

type T_ProductAnswerFormWrapperProps =
  | {
      mode: 'CREATE';
      productId: string;
      inquiryId: string;
    }
  | {
      mode: 'UPDATE';
      productId: string;
      inquiryId: string;
      answerId: string;
      initialData: ProductAnswerFormData;
    };

export default function ProductAnswerFormWrapper(props: T_ProductAnswerFormWrapperProps) {
  const router = useRouter();

  const { mutateAsync: createNewAnswer, isPending: isCreating } = useCreateNewProductAnswer();
  const { mutateAsync: editAnswer, isPending: isEditing } = useEditProductAnswer();

  const onSumbit = async (values: ProductAnswerFormData) => {
    try {
      const processedAttachedFile = values.attached_file?.map((file) => {
        if (file instanceof File) {
          return file;
        }
        if (typeof file === 'object' && 'path' in file) {
          return file.path;
        }
        return file;
      });

      const processedValues = {
        ...values,
        attached_file: processedAttachedFile,
      } as ProductAnswerFormData;

      const { message } =
        props.mode === 'UPDATE'
          ? await editAnswer({
              answerData: processedValues,
              productId: props.productId,
              inquiryId: props.inquiryId,
              answerId: props.answerId,
            })
          : await createNewAnswer({
              answerData: processedValues,
              productId: props.productId,
              inquiryId: props.inquiryId,
            });

      toast.success(message);
      router.push(`/inquiries/${props.inquiryId}/${props.productId}`);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  if (props.mode === 'CREATE') {
    return <ProductAnswerForm mode="CREATE" onSubmit={onSumbit} isSubmitting={isCreating} />;
  }

  return (
    <ProductAnswerForm
      mode="UPDATE"
      initialData={props.initialData}
      onSubmit={onSumbit}
      isSubmitting={isEditing}
    />
  );
}
