import { MAX_AVATAR_FILE_SIZE } from '@/shared/constants';
import { InquiryStatus } from '@/shared/types';
import { z } from 'zod';

const avatarSchema = z
  .instanceof(File, { message: 'آواتار شرکت ضروری است' })
  .refine((file) => file.size <= MAX_AVATAR_FILE_SIZE, {
    message: 'حجم فایل باید کمتر از 5 مگابایت باشد',
  })
  .refine((file) => ['image/png', 'image/jpg', 'image/jpeg', 'image/svg'].includes(file.type), {
    message: 'فرمت فایل معتبر نیست',
  });

const companySchema = z.object({
  id: z.number().optional(),
  image: z.union([z.string().nullable(), avatarSchema.optional()]),
  name: z.string().min(3, 'نام باید حداقل ۳ حرف باشد').max(255, 'نام باید کمتر از 255 حرف باشد'),
  type: z.enum(['customer', 'supplier']),
  register_code: z.string().optional(),
  economic_code: z.string().length(12, 'کد اقتصادی باید 12 کاراکتر باشد'),
  national_code: z.union([
    z.string().length(11, 'کد ملی باید برابر با 11 کاراکتر باشد.'),
    z.string().length(0),
  ]),
  postal_code: z.union([z.string().length(10, 'کد پستی باید 10 رقم باشد'), z.string().length(0)]),
  phone: z.string().length(11, 'شماره تلفن باید 11 رقم باشد'),
  state: z.string(),
  city: z.string(),
  address: z.string().min(1, 'نشانی الزامی است'),
  description: z.string().optional(),
});

const companySocialsSchema = z.object({
  name: z
    .string({ message: 'نام رسانه ی اجتماعی الزامی است' })
    .min(2, 'نام رسانه ی اجتماعی باید بیشتر از 2 کارکتر باشد'),
  address: z
    .string({ message: 'آدرس رسانه ی اجتماعی الزامی است' })
    .url('لطفا یک آدرس معتبر وارد کنید'),
});

type T_CompanyFormData = z.infer<typeof companySchema>;
type T_CompanySocialsFormData = z.infer<typeof companySocialsSchema>;

export enum E_CompanyType {
  'customer' = 'customer',
  'supplier' = 'supplier',
}

interface ICompany extends T_CompanyFormData {
  id: number;
  inquiries_count: number;
  type: E_CompanyType;
  created_at: string;
  updated_at: string;
}

interface ISocial extends T_CompanySocialsFormData {
  id: number;
}

interface ICompanyInquiry {
  id: number;
  company_id: number;
  create_date: string;
  description: string;
  expire_date_time: string;
  number: string;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
}

export {
  type T_CompanyFormData,
  type T_CompanySocialsFormData,
  type ICompany,
  type ISocial,
  type ICompanyInquiry,
  companySchema,
  companySocialsSchema,
};
