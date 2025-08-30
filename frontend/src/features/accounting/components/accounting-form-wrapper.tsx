'use client';

import { handleError } from '@/shared/lib/utils';
import { toast } from 'sonner';
import { useCreateAccountingForm, useEditAccountingForm } from '../hooks/useAccounting';
import { AccountingFormData } from '../types/accounting.schema';
import { useRouter } from 'next/navigation';
import AccountingForm from '../form/accounting-form';

type AccountingFormWrapperProps =
  | {
      mode: 'CREATE';
      productId: string;
      inquiryId: string;
    }
  | {
      mode: 'UPDATE';
      initialData: AccountingFormData;
      accountingId: string;
      productId: string;
      inquiryId: string;
    };

export default function AccountingFormWrapper(props: AccountingFormWrapperProps) {
  const { mutateAsync: createAccountingForm, isPending: isCreating } = useCreateAccountingForm();
  const { mutateAsync: editAccountingForm, isPending: isEditing } = useEditAccountingForm();

  const router = useRouter();

  const onSubmit = async (values: AccountingFormData) => {
    try {
      const { message } =
        props.mode === 'UPDATE'
          ? await editAccountingForm({
              accountingData: values,
              accountingId: props.accountingId,
              productId: props.productId,
            })
          : await createAccountingForm({
              accountingData: values,
              commodityId: props.productId,
              inquiryId: props.inquiryId,
            });
      toast.success(message);
      router.push(`/inquiries/${props.inquiryId}/${props.productId}`);
    } catch (error) {
      toast.error(handleError(error));
    }
  };

  if (props.mode === 'CREATE') {
    return <AccountingForm mode="CREATE" onSubmit={onSubmit} isSubmitting={isCreating} />;
  }

  return (
    <AccountingForm
      mode="UPDATE"
      onSubmit={onSubmit}
      isSubmitting={isEditing}
      initialData={props.initialData}
    />
  );
}
