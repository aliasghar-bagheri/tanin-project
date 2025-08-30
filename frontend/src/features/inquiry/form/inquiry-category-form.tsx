'use client';

import { useForm } from 'react-hook-form';
import { inquiryCategorySchema, InquiryCategoryFormData } from '../types/inquiry-category.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form } from '@/shared/components/ui/form';
import TextField from '@/shared/components/ui/text-field';
import TextareaField from '@/shared/components/ui/textarea-field';
import SelectField from '@/shared/components/ui/select-field';
import SubmitButton from '@/shared/components/ui/submit-button';

type T_InquiryCategoryFormProps =
  | {
      mode: 'CREATE';
      onSubmit: (values: InquiryCategoryFormData) => void;
      isSubmitting?: boolean;
    }
  | {
      mode: 'UPDATE';
      initialData: InquiryCategoryFormData;
      onSubmit: (values: InquiryCategoryFormData) => void;
      isSubmitting?: boolean;
    };

export default function InquiryCategoryForm(props: T_InquiryCategoryFormProps) {
  const isUpdate = props.mode === 'UPDATE';

  const initialData: InquiryCategoryFormData = isUpdate
    ? props.initialData
    : {
        name: '',
        description: '',
        status: 'active',
      };

  const form = useForm<InquiryCategoryFormData>({
    resolver: zodResolver(inquiryCategorySchema),
    defaultValues: initialData,
    mode: 'onBlur',
  });

  const handleSubmit = (values: InquiryCategoryFormData) => {
    props.onSubmit(values);
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <TextField
            form={form}
            name="name"
            label="نام دسته بندی"
            placeholder="نام دسته بندی را وارد کنید"
          />
          <TextareaField
            form={form}
            name="description"
            label="توضیحات"
            placeholder="توضیحات را وارد کنید"
          />
          <SelectField
            form={form}
            name="status"
            label="وضعیت"
            placeholder="وضعیت را انتخاب کنید"
            options={[
              { label: 'فعال', value: 'active' },
              { label: 'غیرفعال', value: 'deactive' },
            ]}
          />
          <SubmitButton
            type="submit"
            disabled={props.isSubmitting}
            isLoading={props.isSubmitting}
            className="w-full">
            {props.mode === 'CREATE' ? 'ایجاد' : 'بروز رسانی'}
          </SubmitButton>
        </form>
      </Form>
    </div>
  );
}
