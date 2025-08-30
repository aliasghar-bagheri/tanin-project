import { z } from 'zod';

const accountingSchema = z.object({
  amount: z.number({ message: 'لطفا یک عدد وارد کنید' }).min(0, 'قیمت واحد نمی‌تواند صفر باشد'),
  doller_price: z
    .number({ message: 'لطفا یک عدد وارد کنید' })
    .min(0, 'نرخ ارز آزاد نمی‌تواند صفر باشد'),
  percent: z.number(),
  tax_percent: z.number(),
  price_transmission: z.union([
    z.number({ message: 'لطفا یک عدد وارد کنید' }),
    z.string().optional(),
  ]),
  company_price_transmission: z.union([
    z.number({ message: 'لطفا یک عدد وارد کنید' }),
    z.string().optional(),
  ]),
  sana_price: z.union([z.number({ message: 'لطفا یک عدد وارد کنید' }), z.string().optional()]),
  final_price: z.number({ message: 'لطفا یک عدد وارد کنید' }).optional(),
  description: z.string({ message: 'لطفا یک عدد وارد کنید' }).optional(),
});

const taxSchema = z.object({
  amount: z.number('مقدار مالیات رو به درستی وارد کنید'),
});

type TaxFormData = z.infer<typeof taxSchema>;

type AccountingFormData = z.infer<typeof accountingSchema>;

interface IAccounting {
  id: number;
  amount: number;
  commodity_id: number;
  company_price_transmission: number;
  created_at: string;
  description: string | null;
  doller_price: number;
  inquiry_id: number;
  percent: number;
  final_price: number;
  accounting_atached: string[];
  price_transmission: number;
  tax_percent: number;
  sana_price: number;
}

export { type AccountingFormData, type IAccounting, type TaxFormData, accountingSchema, taxSchema };
