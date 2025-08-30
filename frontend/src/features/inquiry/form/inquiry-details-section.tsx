import { UseFormReturn } from 'react-hook-form';
import { InquiryFormData } from '../types/inquiry.schema';
import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import FileUploaderField from '@/shared/components/ui/file-uploader-field';
import { NumberInput } from '@/shared/components/ui/number-input';
import ComboboxField from '@/shared/components/ui/combobox-field';
import DatePickerFieldMulti from '@/shared/components/ui/date-picker-field-multi';
import MultiSelectComboboxField from '@/shared/components/ui/multi-select-combobox-field';
import TextareaField from '@/shared/components/ui/textarea-field';

interface IInquiryDetailsSectionProps {
  form: UseFormReturn<InquiryFormData>;
  companies: { value: string; label: string }[];
  inquiryCategories: { value: string; label: string }[];
  inquiryBrands: { value: string; label: string }[];
  isFetchingCategories: boolean;
  isFetchingBrands: boolean;
}

const InquiryDetailsSection = ({
  form,
  companies,
  inquiryCategories,
  inquiryBrands,
  isFetchingCategories,
  isFetchingBrands,
}: IInquiryDetailsSectionProps) => {
  return (
    <Card className="h-fit xl:sticky xl:top-5">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground ">اطلاعات استعلام</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FileUploaderField
          form={form}
          name="inquiry_file"
          sectionType="inquiry"
          labelBtn="افزودن فایل"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <NumberInput form={form} name="number" label="شماره استعلام" isRequired />
          <ComboboxField
            form={form}
            options={companies}
            name="company_id"
            label="نام شرکت"
            placeholder="شرکت را انتخاب کنید"
            isRequired
          />
          <DatePickerFieldMulti
            form={form}
            name="expire_date_time"
            label="تاریخ پایان استعلام"
            placeholder="تاریخ پایان استعلام را انتخاب کنید"
            includeTime
            isRequired
          />
          <ComboboxField
            form={form}
            options={inquiryCategories}
            name="category_id"
            disabled={isFetchingCategories}
            label="دسته بندی"
            placeholder="لطفا یک دسته بندی را انتخاب کنید"
            isRequired
          />
        </div>
        <MultiSelectComboboxField
          form={form}
          name="brand_ids"
          options={inquiryBrands}
          disabled={isFetchingBrands}
          label="برند"
          placeholder="لطفا برند هارو انتخاب کنید"
        />

        <TextareaField form={form} name="description" label="توضیحات" className="col-span-full" />
      </CardContent>
    </Card>
  );
};

export default memo(InquiryDetailsSection);
