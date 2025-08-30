'use client';

import ComboboxField from '@/shared/components/ui/combobox-field';
import FileUploaderField from '@/shared/components/ui/file-uploader-field';
import { FormattedNumberInput } from '@/shared/components/ui/formatted-number-input';
import RadioField from '@/shared/components/ui/radio-field';
import TextField from '@/shared/components/ui/text-field';
import TextareaField from '@/shared/components/ui/textarea-field';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import {
  productAnswerSchema,
  AttachedOptions,
  CompanyOrderOptions,
  MatchOptions,
} from '../types/inquiry-product.schema';
import { ProductAnswerFormData } from '../types/inquiry-product.schema';
import { COUNTRIES } from '@/shared/lib/data/countries';
import { formmatedCurrencies } from '@/shared/lib/data/currencies';
import SubmitButton from '@/shared/components/ui/submit-button';
import ContainerSection from '@/shared/components/ui/container-section';
import BackButton from '@/shared/components/ui/back-button';
import FormWrapper from '@/shared/components/ui/form-wrapper';

type ProductFormProps =
  | {
      mode: 'CREATE';
      onSubmit: (values: ProductAnswerFormData) => Promise<void>;
      isSubmitting: boolean;
    }
  | {
      mode: 'UPDATE';
      initialData: ProductAnswerFormData;
      onSubmit: (values: ProductAnswerFormData) => Promise<void>;
      isSubmitting: boolean;
    };

export default function ProductAnswerForm(props: ProductFormProps) {
  const isUpdate = props.mode === 'UPDATE';

  const currencies = useMemo(() => formmatedCurrencies(), []);

  const initialData: ProductAnswerFormData = isUpdate
    ? { ...props.initialData }
    : {
        match: 'خیر',
        attached: 'خیر',
        company_order: 'ایرانی',
        offer_name_persian: '',
        offer_name_english: '',
        currency_unit: '',
        offer_brand: '',
        builder_contry: '',
        purchase_country: '',
        count: 0,
        builder_price: 0,
        commodity_code: '',
        duration_receipt: '',
        description: '',
      };

  const form = useForm<ProductAnswerFormData>({
    resolver: zodResolver(productAnswerSchema),
    mode: 'onBlur',
    defaultValues: initialData,
  });

  useEffect(() => {
    if (isUpdate && props.initialData) {
      form.reset({ ...props.initialData, description: props.initialData.description ?? '' });
    }
  }, [isUpdate, props.mode === 'UPDATE' ? props.initialData : null, form]);

  // useEffect(() => {
  //   const subscription = form.watch((value, { name }) => {
  //     if (name === 'attached') {
  //       setIsAttached(value.attached === 'بله');
  //     }
  //   });
  //   return () => subscription.unsubscribe();
  // }, [form]);

  const isAttached = form.watch('attached') === 'بله';

  async function handleSubmit(values: ProductAnswerFormData) {
    await props.onSubmit(values);
  }

  const matchOptions = useMemo(
    () => [
      { value: 'خیر' as MatchOptions, label: 'خیر' },
      { value: 'بله' as MatchOptions, label: 'بله' },
    ],
    []
  );

  const companyOrderOptions = useMemo(
    () => [
      { value: 'خارجی' as CompanyOrderOptions, label: 'خارجی' },
      { value: 'ایرانی' as CompanyOrderOptions, label: 'ایرانی' },
    ],
    []
  );

  const attachedOptions = useMemo(
    () => [
      { value: 'خیر' as AttachedOptions, label: 'ندارد' },
      { value: 'بله' as AttachedOptions, label: 'دارد' },
    ],
    []
  );

  return (
    <ContainerSection className="space-y-5">
      <BackButton label="برگشت" />

      <div className="py-6 px-12 bg-white rounded-lg space-y-5">
        <h4 className="text-xl font-medium">فرم واحد بازرگانی</h4>

        <FormWrapper
          form={form}
          disabled={props.isSubmitting}
          onSubmit={handleSubmit}
          className="space-y-5 2xl:container 2xl:mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <TextField
              form={form}
              name="offer_name_persian"
              label="شرح کالای پیشنهادی"
              isRequired
              placeholder="شرح کالای پیشنهادی را وارد کنید"
            />

            <TextField
              form={form}
              name="offer_name_english"
              label="شرح لاتین کالای پیشنهادی"
              isRequired
              placeholder="شرح لاتین کالای پیشنهادی را وارد کنید"
            />

            <TextField
              form={form}
              name="offer_brand"
              label="برند کالای پیشنهادی"
              isRequired
              placeholder="برند کالای پیشنهادی را وارد کنید"
            />

            <ComboboxField
              form={form}
              name="builder_contry"
              label="کشور سازنده کالا"
              options={COUNTRIES}
              isRequired
              placeholder="کشور سازنده را انتخاب کنید"
              emptyMessage="کشوری یافت نشد"
            />

            <ComboboxField
              form={form}
              name="purchase_country"
              label="کالا از چه کشوری خریداری می شود"
              options={COUNTRIES}
              placeholder="کشور خرید را انتخاب کنید"
              emptyMessage="کشوری یافت نشد"
            />

            <ComboboxField
              form={form}
              name="currency_unit"
              label="واحد پول"
              options={currencies}
              isRequired
              placeholder="واحد پول را انتخاب کنید"
              emptyMessage="واحد پولی یافت نشد"
            />

            <FormattedNumberInput form={form} name="count" label="تعداد کالای موجود" isRequired />

            <FormattedNumberInput
              form={form}
              name="builder_price"
              isRequired
              label="قیمت پیشنهادی تامین کننده"
              allowDecimals
            />

            <TextField
              form={form}
              name="duration_receipt"
              label="مدت زمان دریافت"
              isRequired
              placeholder="مدت زمان دریافت را وارد کنید"
            />

            <TextField
              form={form}
              name="commodity_code"
              label="کد فنی کالای پیشنهادی"
              isRequired
              placeholder="کد فنی کالای پیشنهادی را وارد کنید"
            />

            <RadioField
              form={form}
              name="match"
              label="مطابقت دقیق با کالای درخواست داده شده را دارد؟"
              options={matchOptions}
            />

            <RadioField
              form={form}
              name="company_order"
              label="شرکت تامین کننده؟"
              options={companyOrderOptions}
            />

            <RadioField
              form={form}
              name="attached"
              label="پیوست شرکت تامین کننده؟"
              options={attachedOptions}
            />

            {isAttached && (
              <FileUploaderField
                form={form}
                name="attached_file"
                label="پیوست شرکت تامین کننده"
                sectionType="product"
              />
            )}

            <TextareaField
              form={form}
              name="description"
              label="توضیحات"
              className="col-span-full"
            />
          </div>

          <div className="flex justify-end">
            <SubmitButton
              disabled={props.isSubmitting}
              type="submit"
              isLoading={props.isSubmitting}>
              {isUpdate ? 'ویرایش' : 'ثبت'}
            </SubmitButton>
          </div>
        </FormWrapper>
      </div>
    </ContainerSection>
  );
}
