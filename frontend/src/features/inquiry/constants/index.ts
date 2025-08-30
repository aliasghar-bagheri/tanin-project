export const STEP_NAMES_PERSIAN = {
  1: 'اخذ تاییدیه و مقدمات خرید',
  2: 'امور مالی و ارزی',
  3: 'ثبت قانونی و اسناد رسمی',
  4: 'حمل و ورود کالا',
  5: 'نهایی‌سازی و تحویل',
} as const;

export const STATUS_LABELS_PERSIAN = {
  completed: 'تکمیل شده',
  active: 'فعال',
  pending: 'در انتظار',
  approved: 'تأیید شده',
  locked: 'قفل شده',
  inProgress: 'در حال انجام',
} as const;

export const FIELD_LABELS_PERSIAN: Record<string, string> = {
  renwed_price: 'قیمت‌گیری مجدد',
  get_pi: 'دریافت PI (پیش‌فاکتور) مجدد',
  approval: 'تایید خرید توسط مدیریت',
  approval_02: 'تاییدیه دریافت پول از فروشنده',
  exchange: 'صرافی و نرخ ارز',
  transport_mony: 'حواله ارز',
  documentation: 'مستندسازی',
  verification: 'تأیید هویت',
  compliance_check: 'بررسی انطباق',
  final_review: 'بررسی نهایی',
  completion_status: 'وضعیت تکمیل',
  insurance: 'اخذ بیمه',
  order_register: 'ثبت سفارش در سامانه جامع تجارت',
  standard: 'اخذ استاندارد اجباری (در صورت نیاز)',
  send_commodity: 'ارسال بار از مبدأ',
  customs_procedures: 'انجام عملیات گمرکی',
  cusroms_clearance: 'ترخیص کالا',
  currency_statlement: 'رفع تعهد ارزی',
  delivery_commodity: 'تحویل کالا به فروشنده (یعنی تحویل به خریدار نهایی در ایران)',
};

export const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export const STEP_NAMES: Record<number, string> = {
  1: 'دریافت تاییدیه و آماده‌سازی خرید',
  2: 'پرداخت و امور مالی',
  3: 'ثبت سفارش و بیمه',
  4: 'حمل و گمرک',
  5: 'تعهدات و تحویل نهایی',
};

export const PROCESS_PHASES_DATA = [
  {
    name: 'قیمت‌گیری مجدد',
    description: null,
    is_complete: 'false',
    step: 1,
  },
  {
    name: 'دریافت PI (پیش‌فاکتور) مجدد',
    description: null,
    is_complete: 'false',
    step: 1,
  },
  {
    name: 'تایید خرید توسط مدیریت',
    description: null,
    is_complete: 'false',
    step: 1,
  },
  {
    name: 'صرافی و نرخ ارز',
    description: null,
    is_complete: 'false',
    step: 2,
  },
  {
    name: 'حواله ارز',
    description: null,
    is_complete: 'false',
    step: 2,
  },
  {
    name: 'تاییدیه دریافت پول از فروشنده',
    description: null,
    is_complete: 'false',
    step: 2,
  },
  {
    name: 'ثبت سفارش در سامانه جامع تجارت',
    description: null,
    is_complete: 'false',
    step: 3,
  },
  {
    name: 'اخذ بیمه',
    description: null,
    is_complete: 'false',
    step: 3,
  },
  {
    name: 'اخذ استاندارد اجباری (در صورت نیاز)',
    description: null,
    is_complete: 'false',
    step: 3,
  },
  {
    name: 'ارسال بار از مبدأ',
    description: null,
    is_complete: 'false',
    step: 4,
  },
  {
    name: 'انجام عملیات گمرکی',
    description: null,
    is_complete: 'false',
    step: 4,
  },
  {
    name: 'ترخیص کالا',
    description: null,
    is_complete: 'false',
    step: 4,
  },
  {
    name: 'رفع تعهد ارزی',
    description: null,
    is_complete: 'false',
    step: 5,
  },
  {
    name: 'تحویل کالا به فروشنده',
    description: null,
    is_complete: 'false',
    step: 5,
  },
];
