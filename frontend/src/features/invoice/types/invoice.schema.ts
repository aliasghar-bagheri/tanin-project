import { z } from 'zod';

const transactionSchema = z.object({
  attached_file: z
    .array(z.object({ id: z.union([z.number(), z.string()]), path: z.string() }))
    .or(z.custom<File[]>().optional())
    .optional(),
  commodity_code: z.union([z.string().min(1, 'شناسه کالا/خدمات الزامی است'), z.number()]),
  count: z.union([z.number({ message: 'لطفا یک عدد معتبر وارد کنید' }), z.string()]),
  unit: z.string({ message: 'واحد الزامی است' }),
  amount: z.number({ message: 'لطفا یک عدد معتبر وارد کنید' }),
  total_amount: z.number({ message: 'لطفا یک عدد معتبر وارد کنید' }),
  discount_amount: z.number({ message: 'لطفا یک عدد معتبر وارد کنید' }),
  after_discount_amount: z.number({ message: 'لطفا یک عدد معتبر وارد کنید' }),
  tax: z.number({ message: 'لطفا یک عدد معتبر وارد کنید' }),
  final_amount: z.number({ message: 'لطفا یک عدد معتبر وارد کنید' }),
  description: z.string(),
});

const proformaInvoiceSchema = z.object({
  transaction: z.array(transactionSchema),
});

type T_TransactionSchemaTypeFormData = z.infer<typeof transactionSchema>;
type T_ProformaInvoiceFormData = z.infer<typeof proformaInvoiceSchema>;

interface IProformaInvoice {
  id: number;
  inquiry_id: number;
  commodity_code: number;
  count: string;
  unit: string;
  amount: number;
  total_amount: number;
  discount_amount: number;
  after_discount_amount: number;
  tax: number;
  final_amount: number;
  created_at: string;
  updated_at: string;
  amount_of_tax: number;
}

export {
  transactionSchema,
  proformaInvoiceSchema,
  type T_TransactionSchemaTypeFormData,
  type T_ProformaInvoiceFormData,
  type IProformaInvoice,
};
