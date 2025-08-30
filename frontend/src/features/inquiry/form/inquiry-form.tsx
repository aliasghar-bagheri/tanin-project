'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { IInquiry } from '@/shared/types';
import { useCallback } from 'react';
import { inquirySchema, InquiryFormData } from '../types/inquiry.schema';
import SubmitButton from '@/shared/components/ui/submit-button';
import { useGetAllCompanies } from '@/features/company/hooks/useCompany';
import { useGetAllInquiryBrand } from '../hooks/useInquiryBrand';
import { useGetAllInquiryCategory } from '../hooks/useInquiryCategory';
import BackButton from '@/shared/components/ui/back-button';
import ContainerSection from '@/shared/components/ui/container-section';
import FormWrapper from '@/shared/components/ui/form-wrapper';
import InquiryDetailsSection from './inquiry-details-section';
import ProductListSection from './product-list-section';

type T_InquiryFormProps =
  | {
      mode: 'CREATE';
      onSubmit: (values: InquiryFormData) => Promise<void>;
      isSubmitting: boolean;
    }
  | {
      mode: 'UPDATE';
      initialData: IInquiry;
      onSubmit: (values: InquiryFormData) => Promise<void>;
      isSubmitting: boolean;
    };

export default function InquiryForm(props: T_InquiryFormProps) {
  const { transformedCompanies: companies } = useGetAllCompanies();
  const { transformedInquiryBrands: inquiryBrands, isPending: isFetchingBrands } =
    useGetAllInquiryBrand();
  const { transformedInquiryCategories: inquiryCategories, isPending: isFetchingCategories } =
    useGetAllInquiryCategory();

  const isUpdate = props.mode === 'UPDATE';

  const initialData = isUpdate
    ? {
        ...props.initialData,
        technical_description: props.initialData.technical_description || '',
        company_id: `${props.initialData.company_id}`,
      }
    : {
        number: '',
        expire_date_time: new Date(),
        description: '',
        products: [],
      };

  const form = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    mode: 'onChange',
    defaultValues: initialData,
  });

  const handleSubmit = useCallback(
    async (values: InquiryFormData) => {
      console.log(values);

      await props.onSubmit(values);
    },
    [props]
  );

  return (
    <ContainerSection className="py-6">
      <div className="mb-6">
        <BackButton />
      </div>
      <FormWrapper
        form={form}
        onSubmit={handleSubmit}
        className="space-y-6"
        disabled={props.isSubmitting}>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <InquiryDetailsSection
            form={form}
            inquiryBrands={inquiryBrands}
            inquiryCategories={inquiryCategories}
            companies={companies}
            isFetchingBrands={isFetchingBrands}
            isFetchingCategories={isFetchingCategories}
          />

          <ProductListSection form={form} />
        </div>

        <div className="flex justify-end pt-4">
          <SubmitButton type="submit" disabled={props.isSubmitting} isLoading={props.isSubmitting}>
            {props.mode === 'UPDATE' ? 'بروزرسانی' : 'ثبت'}
          </SubmitButton>
        </div>
      </FormWrapper>
    </ContainerSection>
  );
}
