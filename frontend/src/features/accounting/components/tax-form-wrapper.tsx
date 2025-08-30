'use client';

import FormDialog from '@/shared/components/ui/form-dialog';
import { Dispatch, memo, SetStateAction } from 'react';
import TaxForm from '../form/tax-form';
import { toast } from 'sonner';
import { handleError } from '@/shared/lib/utils';
import { TaxFormData } from '../types/accounting.schema';
import { useGetTax, useTaxUpdate } from '../hooks/useTax';

interface ITaxFormWrapper {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

const TaxFormWrapper = ({ open, setOpen }: ITaxFormWrapper) => {
  const { data: taxData, isPending: isFetching } = useGetTax({ enabled: open });

  const { mutateAsync: updateTax, isPending: isUpdating } = useTaxUpdate();
  const handleSubmit = async (data: TaxFormData) => {
    try {
      const { message } = await updateTax(data);
      toast.success(message);
      setOpen(false);
    } catch (error) {
      toast.error(handleError(error));
    }
  };

  return (
    <FormDialog
      form={
        <TaxForm
          handleSubmit={handleSubmit}
          isSubmiting={isUpdating}
          initialData={taxData}
          isLoading={isFetching}
        />
      }
      open={open}
      title="مالیات"
      description="در این فرم شما میتوانید مالیات مربوط به کل سیستم رو تغییر دهید. این مالیات در محاسبه ی قسمت ها در پیش فاکتور خودکار نقش دارد"
      onOpen={setOpen}
    />
  );
};

export default memo(TaxFormWrapper);
