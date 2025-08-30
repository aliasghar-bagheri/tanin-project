import { ICompany } from '@/features/company/types';
import { IInquiry, InquiryStatus, UserRoles } from '@/shared/types';
import { z } from 'zod';

const inquiryProductSchema = z.object({
  file_commodity: z
    .array(
      z.union([
        z.instanceof(File),
        z.string(),
        z.object({ id: z.string().or(z.number()), path: z.string() }),
      ])
    )
    .optional(),
  persian_name: z.string({ message: 'شرح کالا الزامی است' }).min(1, 'شرح کالا الزامی است'),
  english_name: z.string().min(1, 'شرح لاتین کالا الزامی است'),
  brand: z.string().min(1, 'برند کالا الزامی است'),
  tecnical_code: z.string().min(1, 'کد فنی کالا الزامی است'),
  accept_technical: z.enum(['بله', 'خیر']),
  count: z
    .number({ message: 'لطفا یک عدد معتبر وارد کنید' })
    .nonnegative({ message: 'لطفا یک عدد مثبت وارد کنید' }),
  type: z.enum(['عدد', 'متر', 'ست', 'دستگاه', 'لیتر', 'کیلوگرم']),
  technical_description: z.string().nullable(),
  description: z.string().nullable(),
});

const inquirySchema = z.object({
  inquiry_file: z
    .array(
      z.union([
        z.instanceof(File),
        z.string(),
        z.object({ id: z.string().or(z.number()), path: z.string() }),
      ])
    )
    .optional(),
  number: z.string({ message: 'شماره مناقصه الزامی است' }).min(1, 'شماره مناقصه الزامی است'),
  company_id: z.string({ message: 'نام شرکت الزامی است' }).min(1, 'نام شرکت ضروری است'),
  expire_date_time: z.string().or(z.date({ message: 'تاریخ پایان مناقصه ضروری است' })),
  brand_ids: z.array(z.union([z.string(), z.number()], { error: 'برند استعلام ضروری است' })),
  category_id: z.union([z.string(), z.number()], { error: 'دسته بندی استعلام ضروری است' }),
  description: z.string().nullable(),
  commodity: z.array(inquiryProductSchema).nonempty('حداقل یک کالا مورد نیاز است'),
});

type InquiryFormData = z.infer<typeof inquirySchema>;
type InquiryProductFormData = z.infer<typeof inquiryProductSchema>;

interface IInquiryDetails {
  users_inquiry: {
    user_id: string | number;
    user_name: string;
    user_profile: string;
    user_roles: UserRoles;
  }[];
  inquiry: IInquiry & { companies: ICompany };
}

interface IUserInquiry {
  id: number;
  company_name: string;
  created_at: string;
  expire_date_time: string;
  number: string;
  status: InquiryStatus;
}

export {
  type InquiryFormData,
  type InquiryProductFormData,
  type IInquiryDetails,
  type IUserInquiry,
  inquirySchema,
  inquiryProductSchema,
};
