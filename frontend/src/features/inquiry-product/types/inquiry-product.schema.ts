import { IAccounting } from '@/features/accounting/types/accounting.schema';
import { z } from 'zod';

const matchOptionsSchema = z.enum(['بله', 'خیر']);
const companyOrderOptionsSchema = z.enum(['ایرانی', 'خارجی']);
const attachedOptionsSchema = z.enum(['بله', 'خیر']);

const productAnswerSchema = z.object({
  attached_file: z
    .array(
      z.union([
        z.instanceof(File),
        z.string(),
        z.object({ id: z.string().or(z.number()), path: z.string() }),
      ])
    )
    .optional(),
  offer_name_persian: z.string().min(3, 'شرح کالا باید حداقل ۳ حرف باشد'),
  offer_name_english: z.string().min(3, 'شرح لاتین کالا باید حداقل ۳ حرف باشد'),
  offer_brand: z.string().min(1, 'برند کالا را وارد کنید'),
  currency_unit: z.string().min(1, 'واحد پول الزامی است'),
  builder_contry: z.string().min(1, 'کشور سازنده را انتخاب کنید'),
  count: z.number().min(0, 'تعداد کالا ضروری است'),
  builder_price: z.union([z.string(), z.number().min(0, 'قیمت پیشنهادی را وارد کنید')]),
  purchase_country: z.string().min(1, 'کشور خرید کالا الزامی است'),
  commodity_code: z.string().min(1, 'کد فنی کالا را وارد کنید'),
  duration_receipt: z.string().min(1, 'مدت زمان دریافت ضروری است'),
  match: matchOptionsSchema,
  company_order: companyOrderOptionsSchema,
  attached: attachedOptionsSchema,
  description: z.string().optional(),
});

type ProductAnswerFormData = z.infer<typeof productAnswerSchema>;
type MatchOptions = z.infer<typeof matchOptionsSchema>;
type CompanyOrderOptions = z.infer<typeof companyOrderOptionsSchema>;
type AttachedOptions = z.infer<typeof attachedOptionsSchema>;

interface IProductCommentAnswer {
  answer_id: number;
  comment_id: number;
  created_at: string;
  description: string;
  font_type: string | null;
  forward_to: {
    id: number;
    comment_id: number;
    user_id: number;
    created_at: string | null;
    updated_at: string | null;
  };
  updated_at: string;
  user_id: number;
  user_name: string;
}

interface IProductDetail {
  id: number;
  inquiry_id: number;
  persian_name: string;
  english_name: string;
  brand: string;
  tecnical_code: string;
  type: string;
  count: number;
  accept_technical: 'بله' | 'خیر';
  technical_description: string;
  description: string;
  created_at: string;
  inquiry_number: string;
  last_answer: {
    user_name: string;
    created_at: string;
  } | null;
  attached: { path: string }[];
  company: {
    inquiry_id: number;
    inquiry_created: string;
    expire_date_time: string;
    companies_name: string;
  };
  commodity_answers: {
    id: number;
    approved: boolean;
    user_name: string;
    user_profile: string;
    commodity_id: number;
    offer_name_persian: string;
    offer_name_english: string;
    offer_brand: string;
    builder_contry: string;
    currency_unit: string;
    count: number;
    builder_price: number;
    duration_receipt: string;
    commodity_code: string;
    commodity_answer_path?: { answer_id: number; path: string }[];
    match: string;
    company_order: string;
    purchase_country: string;
    attached: string;
    description: string;
    created_at: string;
    updated_at: string;
    comments_answers: IProductCommentAnswer[];
  }[];
  accounting: IAccounting[];
}

interface IProductDetailHeader {
  company?: {
    expire_date_time: string;
  };
  last_answer: {
    user_name: string | null;
    created_at: string | null;
  } | null;
}

type ProductBodyDetail = Omit<
  IProductDetail,
  'technical_description' | 'last_answer' | 'commodity_answers' | 'accounting'
>;

type ProductComment = Omit<
  IProductDetail['commodity_answers'][number],
  'commodity_id' | 'company_order' | 'updated_at' | 'comments_answers'
>;

type ProductCommentsList = Pick<IProductDetail, 'commodity_answers' | 'inquiry_id' | 'accounting'>;

export {
  type IProductCommentAnswer,
  type IProductDetail,
  type IProductDetailHeader,
  type ProductAnswerFormData,
  type MatchOptions,
  type CompanyOrderOptions,
  type AttachedOptions,
  type ProductBodyDetail,
  type ProductCommentsList,
  type ProductComment,
  productAnswerSchema,
};
