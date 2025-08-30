'use client';

import SubmitButton from '@/shared/components/ui/submit-button';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { TaxFormData, taxSchema } from '../types/accounting.schema';
import { Badge } from '@/shared/components/ui/badge';
import { FormattedNumberInput } from '@/shared/components/ui/formatted-number-input';
import FormWrapper from '@/shared/components/ui/form-wrapper';
import { Skeleton } from '@/shared/components/ui/skeleton';

interface ITaxFormProps {
  initialData?: TaxFormData;
  isSubmiting: boolean;
  handleSubmit: (data: TaxFormData) => Promise<void>;
  isLoading?: boolean;
}

export default function TaxForm({
  initialData,
  isSubmiting,
  handleSubmit,
  isLoading,
}: ITaxFormProps) {
  const form = useForm<TaxFormData>({
    resolver: zodResolver(taxSchema),
    mode: 'onBlur',
    defaultValues: {
      amount: initialData?.amount || 0,
    },
  });

  const handleSubmitForm = useCallback(
    async (values: TaxFormData) => {
      await handleSubmit(values);
    },
    [handleSubmit]
  );

  return (
    <FormWrapper form={form} onSubmit={handleSubmitForm} disabled={isSubmiting}>
      <div className="flex items-center gap-2">
        <p className="text-sm">مقدار مالیات فعلی:</p>
        {isLoading ? (
          <Skeleton className="size-7" />
        ) : (
          <Badge variant="outline">{initialData?.amount || 'داده ای دریافت نشد'}</Badge>
        )}
      </div>
      <FormattedNumberInput form={form} name="amount" label="مالیات کل" isRequired />
      <SubmitButton className="w-full" disabled={!form.formState.isValid} isLoading={isSubmiting}>
        بروزرسانی
      </SubmitButton>
    </FormWrapper>
  );
}
