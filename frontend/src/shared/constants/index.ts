import { InquiryStatus } from '@/shared/types';

export const MAX_AVATAR_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export const WORKING_HOUR_OPTIONS = [
  {
    label: 'تمام وقت',
    value: 'تمام وقت',
  },
  {
    label: 'پاره وقت',
    value: 'پاره وقت',
  },
];

export const GENDER_OPTIONS = [
  {
    label: 'مرد',
    value: 'male',
  },
  {
    label: 'زن',
    value: 'female',
  },
];

// User Access Level
export const ACCESS_LEVEL_OPTIONS = [
  {
    label: 'مدیر کل',
    value: 'general_manager',
  },
  {
    label: 'مدیر بازرگانی',
    value: 'business_manager',
  },
  {
    label: 'مدیر حسابداری',
    value: 'accounting_manager',
  },
  {
    label: 'کارشناس استعلام',
    value: 'inquiry_expert',
  },
  {
    label: 'کارشناس حسابداری',
    value: 'accounting_expert',
  },
  {
    label: 'کارشناس بازرگانی',
    value: 'business_expert',
  },
];

export const DEMO_FONTS_LIST = [
  {
    value: 'وزیر متن',
    label: 'وزیر متن',
  },
  {
    value: 'یکان باخ',
    label: 'یکان باخ',
  },
  {
    value: 'ایران سنس',
    label: 'ایران سنس',
  },
];

export const COMPANY_POSITION_OPTIONS = [
  {
    label: 'مشتری',
    value: 'customer',
  },
  {
    label: 'تامین کننده',
    value: 'supplier',
  },
];

export const INQUIRY_STATUS_OPTIONS: {
  label: string;
  value: InquiryStatus;
}[] = [
  {
    label: 'پیش نویس',
    value: InquiryStatus.under_review,
  },
  {
    label: 'کامل شده',
    value: InquiryStatus.confirmed,
  },
  {
    label: 'مختومه',
    value: InquiryStatus.rejected,
  },
  {
    label: 'پروژه خرید',
    value: InquiryStatus.purchased,
  },
];
