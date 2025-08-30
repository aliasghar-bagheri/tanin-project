import { memo, useCallback } from 'react';
import SelectField from '@/shared/components/ui/select-field';
import { FormattedNumberInput } from '@/shared/components/ui/formatted-number-input';
import RadioField from '@/shared/components/ui/radio-field';
import { UseFormReturn } from 'react-hook-form';
import TextareaField from '@/shared/components/ui/textarea-field';
import FileUploaderField from '@/shared/components/ui/file-uploader-field';
import { InquiryFormData } from '@/features/inquiry/types/inquiry.schema';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Package, XIcon } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import TextField from '@/shared/components/ui/text-field';

const COMMODITY_UNIT_LIST = [
  {
    value: 'عدد',
    label: 'عدد',
  },
  {
    value: 'متر',
    label: 'متر',
  },
  {
    value: 'ست',
    label: 'ست',
  },
  {
    value: 'دستگاه',
    label: 'دستگاه',
  },
  {
    value: 'لیتر',
    label: 'لیتر',
  },
  {
    value: 'کیلوگرم',
    label: 'کیلوگرم',
  },
];

interface IProductInquiryItemProps {
  form: UseFormReturn<InquiryFormData>;
  index: number;
  onRemove: (index: number) => void;
}

const ProductInquiryItem = ({ form, index, onRemove }: IProductInquiryItemProps) => {
  const handleRemove = useCallback(() => {
    onRemove(index);
  }, [onRemove, index]);

  return (
    <Card className="relative border-r-4 border-r-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium text-foreground flex items-center gap-2">
            <Package size={16} className="text-primary" />
            کالای {index + 1}
          </CardTitle>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={handleRemove}
            className="h-8 px-3">
            <XIcon size={16} />
            حذف
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <FileUploaderField
          form={form}
          name={`commodity.${index}.file_commodity`}
          sectionType="commodity"
          labelBtn="افزودن فایل کالا"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <TextField
            form={form}
            name={`commodity.${index}.persian_name`}
            label="شرح کالا"
            placeholder="نام فارسی کالا"
            isRequired
          />
          <TextField
            form={form}
            name={`commodity.${index}.english_name`}
            label="شرح لاتین کالا"
            placeholder="نام انگلیسی کالا"
            isRequired
          />
          <TextField
            form={form}
            name={`commodity.${index}.tecnical_code`}
            label="کد فنی کالای درخواستی"
            placeholder="کد فنی"
            isRequired
          />
          <TextField
            form={form}
            name={`commodity.${index}.brand`}
            label="برند کالا درخواستی"
            placeholder="نام برند"
            isRequired
          />
          <SelectField
            form={form}
            name={`commodity.${index}.type`}
            label="واحد کالا"
            options={COMMODITY_UNIT_LIST}
            isRequired
          />
          <FormattedNumberInput
            form={form}
            name={`commodity.${index}.count`}
            label="تعداد اقلام درخواستی"
            placeholder="0"
            isRequired
          />
        </div>
        <div className="space-y-4">
          <RadioField
            form={form}
            name={`commodity.${index}.accept_technical`}
            options={[
              { value: 'خیر', label: 'خیر' },
              { label: 'بله', value: 'بله' },
            ]}
            label="کالا نیازمند تاییدیه ها یا شرایط خاص می باشد؟"
          />
          {form.watch(`commodity.${index}.accept_technical`) === 'بله' && (
            <TextareaField
              form={form}
              name={`commodity.${index}.technical_description`}
              className="col-span-full"
              label="توضیحات تاییدیه ها"
              placeholder="شرایط و تاییدیه های مورد نیاز را شرح دهید..."
            />
          )}
          <TextareaField
            form={form}
            name={`commodity.${index}.description`}
            className="col-span-full"
            label="توضیحات"
            placeholder="توضیحات اضافی در مورد این کالا..."
          />
        </div>
      </CardContent>
    </Card>
  );
};
export default ProductInquiryItem;
