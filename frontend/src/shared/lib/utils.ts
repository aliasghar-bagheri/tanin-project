import { NavLink } from '@/shared/constants/sidebarLinks';
import { AxiosError, AxiosRequestConfig } from 'axios';
import { clsx, type ClassValue } from 'clsx';
import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import { twMerge } from 'tailwind-merge';
import { E_CompanyType } from '@/features/company/types';
import { IInquiry, InquiryStatus, UserRoles } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatFileSize(bytes: number) {
  if (bytes === 0) return '0 Bytes';

  const k = 1000,
    dm = 2,
    sizes = ['Bytes', 'KB', 'MB', 'GB'],
    i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function generatePaginationPage(currentPage: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }).map((_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages - 1, totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
}

export function handleError(error: unknown): string {
  if (error instanceof AxiosError) {
    if (error.response) {
      const errorMsg = error.response.data.message;
      if (errorMsg && typeof errorMsg === 'object') {
        return `${errorMsg[Object.keys(errorMsg)[0]][0] || 'متاسفانه خطایی رخ داد'}`;
      }

      return `${errorMsg || 'متاسفانه خطایی رخ داد'}`;
    }

    if (error.request) {
      return 'متاسفانه پاسخی از سرور دریافت نشد.';
    }
  }

  if (error instanceof Error) {
    return `${error.message}`;
  }

  return 'متاسفانه خطایی رخ داد';
}

export function setCookieOnReq(cookies: ReadonlyRequestCookies) {
  const token = cookies.get('token');
  let options: AxiosRequestConfig = {};
  if (token) {
    options = {
      headers: {
        Cookie: `${token.name}=${token.value}`,
      },
    };
  }
  return options;
}

export function toLocalDateString(date: string, options?: Intl.DateTimeFormatOptions) {
  if (date === '0000-00-00') {
    return 'تاریخ نامعتبر است';
  }

  return new Date(date).toLocaleString('fa-IR', {
    day: 'numeric',
    year: 'numeric',
    month: 'numeric',
    ...options,
  });
}

export function toPersianCompanyRole(role: E_CompanyType) {
  switch (role) {
    case E_CompanyType.customer:
      return 'مشتری';
    case E_CompanyType.supplier:
      return 'تامین کننده';
  }
}

export function toPersianInquiryStatus(status: InquiryStatus) {
  switch (status) {
    case InquiryStatus.under_review:
      return 'پیش نویس';
    case InquiryStatus.purchased:
      return 'پروژه خرید';
    case InquiryStatus.confirmed:
      return 'کامل شده';
    case InquiryStatus.rejected:
      return 'مختومه';
  }
}

export function toPersianUserRole(role?: UserRoles) {
  switch (role) {
    case 'general_manager':
      return 'مدیر';
    case 'accounting_expert':
      return 'کارشناس حسابداری';
    case 'accounting_manager':
      return 'مدیر حسابداری';
    case 'business_expert':
      return 'کارشناس بازرگانی';
    case 'business_manager':
      return 'مدیر بازرگانی';
    case 'inquiry_expert':
      return 'کارشناس استعلام';
    default:
      return 'نامشخص';
  }
}

export function formatNumberWithCommas(value: string | number): string {
  const numStr = typeof value === 'number' ? value.toString() : value;

  if (isNaN(Number(numStr))) {
    return '0';
  }

  const [wholePart, decimalPart] = numStr.split('.');

  const formattedWholePart = wholePart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return decimalPart ? `${formattedWholePart}.${decimalPart}` : formattedWholePart;
}

// Helper function to filter navigation items based on user role
export function filterNavigationByRole(
  navigation: NavLink[],
  userRole: UserRoles | null
): NavLink[] {
  if (!userRole) return [];

  return navigation.filter((item) => {
    // Check if the user's role is in the allowed roles for this item
    const isAllowed = item.allowedRoles.includes(userRole);

    // If there are sub-items, filter those too
    if (isAllowed && item.items) {
      const filteredItems = item.items.filter((subItem) => subItem.allowedRoles.includes(userRole));

      return {
        ...item,
        items: filteredItems,
      };
    }

    return isAllowed;
  });
}

// Helper function to check if a user has access to a specific route
export function isAccessRoute(
  routePermissions: Record<string, string[]>,
  route: string,
  userRole: UserRoles
): boolean {
  if (!userRole) return false;

  if (routePermissions[route] && routePermissions[route].includes(userRole)) {
    return true;
  }

  for (const [path, roles] of Object.entries(routePermissions)) {
    if (path.startsWith(route) && roles.includes(userRole)) {
      return true;
    }
  }

  return false;
}

export function getFileSuffixFromUrl(url: string) {
  return url && typeof url === 'string' ? url.split('.').at(-1) : '';
}

export function handleImageOrFile(url: string): 'file' | 'image' {
  if (!url) throw new Error('No url entered.');

  const imagesSuffix = ['png', 'jpeg', 'jpg'];
  const suffixUrl = getFileSuffixFromUrl(url);

  if (suffixUrl && imagesSuffix.includes(suffixUrl)) {
    return 'image';
  }

  return 'file';
}

export function toPersianNumber(value: number | string) {
  const persianNumber = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  // Convert to string if it's a number
  const strValue = value.toString();

  // Check if the input is already in Persian numbers
  const isPersian = persianNumber.some((num) => strValue.includes(num));

  // If it's already Persian, return as is
  if (isPersian) {
    return strValue;
  }

  // Convert English to Persian
  return strValue.replace(/\d/g, (x) => persianNumber[parseInt(x)]);
}

export function processQueries(queries: IInquiry[]) {
  return queries.reduce(
    (acc, query) => {
      acc.total += 1;

      switch (query.status) {
        case InquiryStatus.under_review:
          acc.draft += 1;
          break;
        case InquiryStatus.rejected:
          acc.rejected += 1;
          break;
        case InquiryStatus.confirmed:
          acc.completed += 1;
          break;
        case InquiryStatus.purchased:
          acc.purchased += 1;
          break;
      }

      return acc;
    },
    { total: 0, draft: 0, rejected: 0, completed: 0, purchased: 0 }
  );
}

export function getFileExtension(fileName: string) {
  return fileName.split('.').pop()?.toLowerCase() || '';
}

export function isPreviewable(fileName: string): boolean {
  const previewableExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'mp4', 'webm', 'txt'];
  return previewableExtensions.includes(getFileExtension(fileName));
}

export function getMimeType(fileName: string): string {
  const ext = getFileExtension(fileName);
  const map: Record<string, string> = {
    pdf: 'application/pdf',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    txt: 'text/plain',
    mp4: 'video/mp4',
    webm: 'video/webm',
  };

  return map[ext] || 'application/octet-stream';
}
