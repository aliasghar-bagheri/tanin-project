import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import {
  getAllTechnicalCode,
  getAllUsersRegisteredInquiry,
  getSystemReportsApi,
} from '../services/system-reports.service';
import queryString from 'query-string';
import { toPersianMonthName } from '@/shared/utils/to-persian-month-name';

// Cache time constants
const STALE_TIME = 1000 * 60 * 60 * 24; // 1 day
const GC_TIME = 1000 * 60 * 60 * 48; // 2 day

// --------------------- Get all users registered inquiry  ---------------------
export function useGetAllUsers() {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_USERS_REGISTERED_INQUIRY],
    queryFn: async () => await getAllUsersRegisteredInquiry(),
  });

  const transformedUsers =
    data && data.length > 0
      ? data.map((user) => ({
          value: `${user.user_id}`,
          label: user.user_name,
        }))
      : [];

  return { transformedUsers, data, isPending };
}

// --------------------- Get all technical code  ---------------------
export function useGetAllTechnicalCode() {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_TECHNICAL_CODE],
    queryFn: async () => await getAllTechnicalCode(),
  });

  const transformedTechnicalCodes =
    data && data.length > 0
      ? data.map((technicalCode, index) => ({
          value: `${index}`,
          label: technicalCode.tecnical_code,
        }))
      : [];

  return { transformedTechnicalCodes, data, isPending };
}

// --------------------- Get data system reports  ---------------------
export function useSystemReports() {
  const searchParams = useSearchParams();

  const filters = {
    user_id: searchParams.get('user_id') || undefined,
    company_id: searchParams.get('company_id') || undefined,
    technical_code: searchParams.get('technical_code') || undefined,
    category_id: searchParams.get('category_id') || undefined,
    start_date: searchParams.get('start_date') || undefined,
    end_date: searchParams.get('end_date') || undefined,
  };

  const queries = queryString.stringify(filters);

  const { data, isPending, error } = useQuery({
    queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS, filters],
    queryFn: async () => await getSystemReportsApi(queries),
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    select: (rawData) => {
      const sorted = [...rawData].sort(
        (a, b) => b.year - a.year || b.month_number - a.month_number
      );

      // Create an array of the last 12 months with default values
      const allMonths = Array.from({ length: 12 }, (_, i) => ({
        month: toPersianMonthName(12 - i),
        under_review: 0,
        rejected: 0,
        purchase: 0,
      }));

      // Get the last 12 months of actual data
      const last12 = sorted.slice(0, 12).reverse();

      // Create a map of existing data using month numbers as keys
      const dataMap = new Map(
        last12.map((item) => [
          item.month_number,
          {
            month: toPersianMonthName(item.month_number) || item.month_name,
            under_review: item.status_breakdown.under_review,
            rejected: item.status_breakdown.rejected,
            purchase: item.status_breakdown.purchased,
          },
        ])
      );

      // Merge the default months with actual data where available
      return allMonths.map((defaultMonth, index) => {
        const monthNumber = 12 - index;
        return dataMap.get(monthNumber) || defaultMonth;
      });
    },
  });

  return {
    data,
    isPending,
    error,
    filters,
  };
}
