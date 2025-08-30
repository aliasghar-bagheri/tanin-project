'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { IProformaInvoice } from '../types/invoice.schema';
import FormWrapper from '@/shared/components/ui/form-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { useUpdateProformaInvoice } from '../hooks/useProformaInvoice';
import z from 'zod';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';

interface IProformaInvoiceFormProps {
  initialData: IProformaInvoice[];
  onCloseEditMode: () => void;
}

const commoditySchema = z.object({
  id: z.number(), // Read-only, for identification
  inquiry_id: z.number(),
  commodity_code: z.number(),
  count: z.string().min(1, { message: 'Count is required' }).regex(/^\d+$/, 'Must be a number'),
  unit: z.string().min(1, { message: 'Unit is required' }),
  amount: z.number().min(0, { message: 'Amount must be non-negative' }),
  discount_amount: z.number().min(0, { message: 'Discount must be non-negative' }),
  tax: z.number().min(0, { message: 'Tax rate must be non-negative' }),
  // Derived fields: We'll compute these on submit or on change, but include in schema for completeness
  total_amount: z.number(),
  after_discount_amount: z.number(),
  amount_of_tax: z.number(),
  final_amount: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

// Schema for the entire form (array of commodities)
const formSchema = z.object({
  commodities: z.array(commoditySchema),
});

// Type inference for form values
type FormValues = z.infer<typeof formSchema>;

export default function ProformaInvoiceForm({
  initialData,
  onCloseEditMode,
}: IProformaInvoiceFormProps) {
  const { isPending: isUpdating } = useUpdateProformaInvoice();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      commodities: initialData.map((item) => ({
        ...item,
        count: item.count.toString(), // Ensure string for input
      })),
    },
    mode: 'onChange', // Validate on change for real-time feedback
  });

  const { fields } = useFieldArray({
    control: form.control,
    name: 'commodities',
  });

  // // Function to recalculate derived fields for a specific index
  // const recalculate = (index: number) => {
  //   const values = form.getValues()
  //   const item = values.commodities[index]
  //   const countNum = parseInt(item.count, 10)
  //   const total = countNum * item.amount
  //   const afterDiscount = total - item.discount_amount
  //   const taxAmount = afterDiscount * item.tax
  //   const final = afterDiscount + taxAmount

  //   form.setValue(`commodities.${index}.total_amount`, total)
  //   form.setValue(`commodities.${index}.after_discount_amount`, afterDiscount)
  //   form.setValue(`commodities.${index}.amount_of_tax`, taxAmount)
  //   form.setValue(`commodities.${index}.final_amount`, final)
  // }

  // Submit handler
  function onSubmit(values: FormValues) {
    // Recalculate all items before submit (in case not done on change)
    // values.commodities.forEach((_, index) => recalculate(index))
    console.log('Updated commodities:', values.commodities);
    // TODO: Send to API, e.g., await updateCommodities(values.commodities)
    // setIsEditing(false) // Exit edit mode after submit
  }

  return (
    <FormWrapper form={form} onSubmit={onSubmit} disabled={isUpdating} className="space-y-8">
      <h2 className="text-xl font-bold">ویرایش کالا ها</h2>
      {fields.map((field, index) => (
        <Card key={field.id}>
          <CardHeader>
            <CardTitle>
              کالای {index + 1} (ID: {field.id})
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <FormField
              control={form.control}
              name={`commodities.${index}.count`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تعداد</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        // recalculate(index) // Recalc on change
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={`commodities.${index}.unit`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>واحد</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={`commodities.${index}.amount`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>مقدار</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => {
                        field.onChange(parseFloat(e.target.value) || 0);
                        // recalculate(index)
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={`commodities.${index}.discount_amount`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>مقدار تخفیف</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => {
                        field.onChange(parseFloat(e.target.value) || 0);
                        // recalculate(index)
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={`commodities.${index}.tax`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نرخ مالیات</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => {
                        field.onChange(parseFloat(e.target.value) || 0);
                        // recalculate(index)
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Read-only derived fields (display only) */}
            <div className="space-y-2">
              <p>مبلغ کل: {form.watch(`commodities.${index}.total_amount`)}</p>
              <p>مبلغ پس از تخفیف: {form.watch(`commodities.${index}.after_discount_amount`)}</p>
              <p>مقدار تخفیف: {form.watch(`commodities.${index}.amount_of_tax`)}</p>
              <p>مبلغ نهایی: {form.watch(`commodities.${index}.final_amount`)}</p>
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="flex space-x-4">
        <Button type="button" variant="outline" onClick={onCloseEditMode}>
          انصراف
        </Button>
        <Button type="submit">بروزرسانی پیش فاکتور</Button>
      </div>
    </FormWrapper>
  );
}
