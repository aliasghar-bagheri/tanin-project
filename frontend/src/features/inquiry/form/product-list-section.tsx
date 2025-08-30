import { useFieldArray, UseFormReturn } from 'react-hook-form';
import { InquiryFormData } from '../types/inquiry.schema';
import { memo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { PlusIcon } from 'lucide-react';
import ProductInquiryItem from '@/features/inquiry/form/product-inquiry-item';

interface IProductListSectionProps {
  form: UseFormReturn<InquiryFormData>;
}

const ProductListSection = ({ form }: IProductListSectionProps) => {
  const { append, remove, fields } = useFieldArray({
    name: 'commodity',
    control: form.control,
  });

  const handleAddCommodity = useCallback(() => {
    append({
      brand: '',
      persian_name: '',
      type: 'دستگاه',
      english_name: '',
      tecnical_code: '',
      count: 0,
      accept_technical: 'بله',
      technical_description: '',
      description: '',
    });
  }, [append]);

  const handleRemoveCommodity = useCallback(
    (index: number) => {
      remove(index);
    },
    [remove]
  );

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">اطلاعات کالاها</CardTitle>
        {form.formState.errors.commodity && (
          <p className="text-sm font-medium text-destructive">
            نیاز است حداقل یک کالا را وارد کنید
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {fields.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p className="mb-4">هیچ کالایی اضافه نشده است</p>
            <Button
              type="button"
              variant="outline"
              className="mx-auto"
              onClick={handleAddCommodity}>
              <PlusIcon size={16} />
              افزودن اولین کالا
            </Button>
          </div>
        )}

        {fields.map((field, index) => (
          <ProductInquiryItem
            key={field.id}
            form={form}
            index={index}
            onRemove={handleRemoveCommodity}
          />
        ))}

        {fields.length > 0 && (
          <Button type="button" variant="outline" className="w-full" onClick={handleAddCommodity}>
            <PlusIcon size={16} />
            افزودن کالای جدید
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default memo(ProductListSection);
