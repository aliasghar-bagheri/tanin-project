'use client';

import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import {
  accountingSchema,
  AccountingFormData,
} from '@/features/accounting/types/accounting.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import BackButton from '@/shared/components/ui/back-button';
import { FormattedNumberInput } from '@/shared/components/ui/formatted-number-input';
import TextareaField from '@/shared/components/ui/textarea-field';
import SubmitButton from '@/shared/components/ui/submit-button';
import ContainerSection from '@/shared/components/ui/container-section';
import FormWrapper from '@/shared/components/ui/form-wrapper';

export type T_AccountingFormProps =
  | {
      mode: 'CREATE';
      onSubmit: (values: AccountingFormData) => Promise<void>;
      isSubmitting: boolean;
    }
  | {
      mode: 'UPDATE';
      onSubmit: (values: AccountingFormData) => Promise<void>;
      initialData: AccountingFormData;
      isSubmitting: boolean;
    };

export default function AccountingForm(props: T_AccountingFormProps) {
  const isUpdate = props.mode === 'UPDATE';

  const initialData: AccountingFormData = isUpdate
    ? { ...props.initialData, description: `${props.initialData.description || ''}` }
    : {
        amount: 0,
        doller_price: 0,
        percent: 0,
        tax_percent: 0,
        price_transmission: 0,
        company_price_transmission: 0,
        sana_price: 0,
        final_price: 0,
        description: '',
      };

  const form = useForm<AccountingFormData>({
    resolver: zodResolver(accountingSchema),
    mode: 'onBlur',
    defaultValues: initialData,
  });

  const amount = form.watch('amount') || 0;
  const dollerPrice = form.watch('doller_price') || 0;
  const percent = form.watch('percent') || 0;
  const priceTransmission = form.watch('price_transmission') || 0;
  const companyPriceTransmission = form.watch('company_price_transmission') || 0;
  const taxPercent = form.watch('tax_percent') || 0;

  useEffect(() => {
    const basePrice = amount * dollerPrice;
    const profitAmount = basePrice * (percent / 100);

    // Calculate subtotal before tax
    const subtotal =
      basePrice + // Base price
      profitAmount + // Profit
      Number(priceTransmission) + // Shipping cost from sender
      Number(companyPriceTransmission); // Company shipping cost

    // Calculate tax on the subtotal
    const taxAmount = subtotal * (taxPercent / 100);

    // Final price is subtotal plus tax
    const calculatedResult = subtotal + taxAmount;

    form.setValue('final_price', calculatedResult, { shouldValidate: true });
  }, [amount, dollerPrice, percent, priceTransmission, companyPriceTransmission, taxPercent, form]);

  async function handleSubmit(values: AccountingFormData) {
    await props.onSubmit(values);
  }

  return (
    <ContainerSection className="space-y-5">
      <BackButton />
      <div className="py-6 px-12 bg-white rounded-lg space-y-5">
        <h4 className="text-xl font-medium">فرم حسابداری</h4>
        <FormWrapper
          form={form}
          onSubmit={handleSubmit}
          className="space-y-3"
          disabled={props.isSubmitting}>
          <div className="grid grid-cols-4 gap-6">
            <FormattedNumberInput form={form} name="amount" label="قیمت واحد (دلار)" isRequired />
            <FormattedNumberInput
              form={form}
              name="doller_price"
              label="نرخ ارز آزاد (ریال)"
              isRequired
            />
            <FormattedNumberInput form={form} name="percent" label="درصد سود" isRequired />
            <FormattedNumberInput form={form} name="tax_percent" label="درصد مالیات" isRequired />
            <FormattedNumberInput
              form={form}
              name="price_transmission"
              label="هزینه حمل ارسال کننده (نماینده شرکت در امارات) (ریال)"
            />
            <FormattedNumberInput
              form={form}
              name="company_price_transmission"
              label="هزینه حمل شرکت تامین کننده در صورت وجود (ریال)"
            />
            <FormattedNumberInput form={form} name="sana_price" label="نرخ ارز ثنا (دلار)" />
            <FormattedNumberInput
              form={form}
              name="final_price"
              label="نتیجه نهایی (ریال)"
              readOnly={true}
            />
            <TextareaField
              form={form}
              name="description"
              label="توضیحات"
              className="col-span-full"
            />
          </div>
          <div className="flex justify-end">
            <SubmitButton isLoading={props.isSubmitting}>
              {isUpdate ? 'بروزرسانی' : 'ثبت'}
            </SubmitButton>
          </div>
        </FormWrapper>
      </div>
    </ContainerSection>
  );
}
