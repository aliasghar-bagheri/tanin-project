'use client';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import SelectField from '@/shared/components/ui/select-field';
import TextField from '@/shared/components/ui/text-field';
import TextareaField from '@/shared/components/ui/textarea-field';
import { COMPANY_POSITION_OPTIONS } from '@/shared/constants';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { companySchema, T_CompanyFormData } from '../types';
import { NumberInput } from '@/shared/components/ui/number-input';
import AvatarUploader from '@/shared/components/ui/avatar-uploader';
import ContainerSection from '@/shared/components/ui/container-section';
import BackButton from '@/shared/components/ui/back-button';
import SubmitButton from '@/shared/components/ui/submit-button';

type CompanyFormProps =
  | {
      mode: 'CREATE';
      isSubmitting: boolean;
      onSubmit: (values: T_CompanyFormData) => void;
    }
  | {
      mode: 'UPDATE';
      initialData: T_CompanyFormData;
      isSubmitting: boolean;
      onSubmit: (values: T_CompanyFormData) => void;
    };

export default function CompanyForm(props: CompanyFormProps) {
  const isUpdate = props.mode === 'UPDATE';

  const initialCompanyData: T_CompanyFormData = isUpdate
    ? {
        ...props.initialData,
        register_code: props.initialData.register_code ?? '',
        economic_code: props.initialData.economic_code ?? '',

        address: props.initialData.address ?? '',
        city: props.initialData.city ?? '',
        state: props.initialData.state ?? '',
        national_code: props.initialData.national_code ?? '',
        postal_code: props.initialData.postal_code ?? '',
        phone: props.initialData.phone ?? '',
        description: props.initialData.description ?? '',
      }
    : {
        name: '',
        register_code: '',
        type: 'customer',
        economic_code: '',
        national_code: '',
        phone: '',
        postal_code: '',
        city: '',
        state: '',
        address: '',
        description: '',
      };

  const form = useForm<T_CompanyFormData>({
    resolver: zodResolver(companySchema),
    mode: 'onChange',
    defaultValues: initialCompanyData,
  });

  const handleSubmit = async (values: T_CompanyFormData) => {
    props.onSubmit(values);
  };

  return (
    <ContainerSection className="space-y-5">
      <BackButton label="برگشت" />
      <div className="py-7 px-14 bg-white rounded-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
            <div className="grid grid-cols-5 gap-3">
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem className="border">
                    <FormLabel>پروفایل شرکت</FormLabel>
                    <FormControl>
                      <AvatarUploader
                        src={
                          isUpdate
                            ? typeof props.initialData.image === 'string'
                              ? props.initialData.image
                              : undefined
                            : undefined
                        }
                        onBlur={field.onBlur}
                        handleChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <TextField
                form={form}
                name="name"
                placeholder="شرکت آریا"
                label="نام شرکت"
                isRequired
              />
              <NumberInput form={form} name="register_code" placeholder="12345" label="شماره ثبت" />
              <NumberInput form={form} isRequired name="economic_code" label="کد اقتصادی" />

              <NumberInput form={form} name="national_code" label="شناسه ملی" />
              <NumberInput form={form} name="postal_code" label="کد پستی" />
              <NumberInput form={form} name="phone" label="شماره تلفن" isRequired />
              <TextField form={form} name="state" label="استان" isRequired />
              <TextField form={form} name="city" label="شهرستان" isRequired />

              <SelectField
                form={form}
                name="type"
                options={COMPANY_POSITION_OPTIONS}
                label="واحد شرکت"
                placeholder="واحد شرکت را انتخاب کنید"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <TextareaField form={form} name="address" label="نشانی" isRequired />
              <TextareaField form={form} name="description" label="توضیحات شرکت" />
            </div>
            <div className="flex justify-end">
              <SubmitButton
                disabled={!form.formState.isValid || props.isSubmitting}
                isLoading={props.isSubmitting}>
                {props.mode === 'UPDATE' ? 'بروزرسانی' : 'ایجاد'} شرکت
              </SubmitButton>
            </div>
          </form>
        </Form>
      </div>
    </ContainerSection>
  );
}
