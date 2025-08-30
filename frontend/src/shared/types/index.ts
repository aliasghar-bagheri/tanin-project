import { ICompany } from '@/features/company/types';

export type UserRoles =
  | 'general_manager'
  | 'business_manager'
  | 'accounting_manager'
  | 'inquiry_expert'
  | 'accounting_expert'
  | 'business_expert';

export enum InquiryStatus {
  'under_review' = 'under_review',
  'confirmed' = 'confirmed',
  'rejected' = 'rejected',
  'purchased' = 'purchased',
}

// ************************* Inquiry
export interface IInquiryCommodity {
  id: number;
  english_name: string;
  persian_name: string;
  inquiry_file?: string[];
  brand: string;
  tecnical_code: string;
  type: 'عدد' | 'متر' | 'ست' | 'دستگاه' | 'لیتر';
  accept_amount: string;
  accept_technical: 'بله' | 'خیر';
  answer_count: number;
  description: string;
  file_commodity?: { id: number; path: string }[];
  inquiry_id: number;
  last_answer?: { name: string; roles: UserRoles; last_time: string };
}

export interface IInquiry {
  id: number;
  company_name: string;
  company_id: string;
  description: string;
  inquiry_file?: { id: number; path: string }[];
  value_of_inquiry: string;
  commodity: IInquiryCommodity[];
  number: string;
  status: InquiryStatus;
  technical_accept: string;
  technical_description: string;
  created_at: string;
  updated_at: string;
  expire_date_time: string;
}

export type InquiryDetails = Omit<
  IInquiry,
  'company_name' | 'inquery_commodity' | 'technical_accept' | 'technical_description'
> & {
  created_date: string;
  companies: ICompany;
  commodity: IInquiryCommodity[];
};

export type InquiryType = 'عدد' | 'متر' | 'ست' | 'دستگاه' | 'لیتر';
export interface INewInquiry {
  number: string;
  technical_accept: string;
  tecnical_description: string;
  expire_date_time: string;
  description: string;
  comodity: [
    persian_name: string,
    english_name: string,
    brand: string,
    tecnical_code: number,
    accept_tecnical: string,
    type: InquiryType,
    path: File[],
    description?: string
  ];
}
export interface IUser {
  id: number;
  name: string;
  email: string;
  roles: UserRoles;
  birthday?: string | Date;
  gender: 'male' | 'female';
  job?: string;
  password?: string;
  profile?: string;
  phone: string;
  working_hour: string;
  created_at: string;
}

// ************************* Social Media

export interface ISocialMedia {
  id: number;
  company_id: number;
  name: string;
  address: string;
  created_at: string;
  updated_at: string;
}

export interface ISocialMediaCreation {
  company_id: string | number;
  name: string;
  address: string;
}

// ******************************* System Log
export interface ISystemLog {
  id: number;
  user_id: number;
  user_name: string;
  inquiry_number: number | null;
  description: string | null;
  type: string;
  created_at: string;
}

export interface IProformaInvoice {
  id: number;
  inquiry_id: number;
  commodity_code: string | number;
  count: string | number;
  unit: string;
  amount: number;
  total_amount: number;
  discount_amount: number;
  after_discount_amount: number;
  tax: number;
  final_amount: number;
  description: string;
  attached_file?: { id: number; path: string }[];
  created_at: string;
}

export interface IApiResponse<T> {
  data: T;
  status?: string;
  message: string;
  pagination?: IPagination;
}

export interface IPagination {
  current_page: number;
  per_page: number;
  total: number;
  has_next_page: boolean;
  has_previous_page: boolean;
  last_page: number;
  total_page: number;
  total_pages: number;
}
