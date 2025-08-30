import { QUERY_KEYS } from "@/shared/lib/tanstack-query/QueryKeys";
import {
  getCurrentUserInquiriesApi,
  getDashboardCardDataApi,
  getUserWorkingHourApi,
} from "@/features/dashboard/services/dashboard.service";
import { useQuery } from "@tanstack/react-query";

export const useGetDashboardCardData = () => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_DASHBOARD_CARD_DATA],
    queryFn: getDashboardCardDataApi,
  });

  return { data, isPending };
};

export const useGetCurrentUserInquiries = () => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_CURRENT_USER_INQUIRIES],
    queryFn: getCurrentUserInquiriesApi,
  });

  return { data, isPending };
};

export const useGetUserWorkingHours = (userId: string | number) => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_USER_WORKING_HOUR, userId],
    queryFn: async ({ queryKey }) => await getUserWorkingHourApi(queryKey[1]),
  });

  return { data, isPending };
};
