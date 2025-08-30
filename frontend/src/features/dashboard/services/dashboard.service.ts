import { http } from '@/config/axios';
import { getAllInquiriesApi } from '@/features/inquiry/services/inquiry.service';
import { InquiryStatus } from '@/shared/types';
import { AxiosRequestConfig } from 'axios';
import queryString from 'query-string';

export async function getDashboardCardDataApi(options?: AxiosRequestConfig) {
  try {
    const queries: Record<InquiryStatus, string> = {
      under_review: queryString.stringify({ status: 'under_review' }),
      rejected: queryString.stringify({ status: 'rejected' }),
      confirmed: queryString.stringify({ status: 'confirmed' }),
      purchased: queryString.stringify({ status: 'purchased' }),
    };

    const [totalData, underReviewData, rejectedData, confirmedData, purchasedData] =
      await Promise.all([
        getAllInquiriesApi({ options }),
        getAllInquiriesApi({ queries: queries.under_review, options }),
        getAllInquiriesApi({ queries: queries.rejected, options }),
        getAllInquiriesApi({ queries: queries.confirmed, options }),
        getAllInquiriesApi({ queries: queries.purchased, options }),
      ]);

    const total = totalData ? totalData.pagination.total : 0;
    const draft = underReviewData ? underReviewData.pagination.total : 0;
    const rejected = rejectedData ? rejectedData.pagination.total : 0;
    const completed = confirmedData ? confirmedData.pagination.total : 0;
    const purchased = purchasedData ? purchasedData.pagination.total : 0;

    return { total, draft, rejected, completed, purchased };
  } catch (error) {
    console.log(error);
    return { total: 0, draft: 0, rejected: 0, completed: 0, purchased: 0 };
  }
}

export async function getRecentUsersApi(props?: {
  queries?: string;
  options?: AxiosRequestConfig;
}) {
  try {
    const { data } = await http.get(`/dashbord?${props?.queries}`, props?.options);

    const { data: recentUsersData } = data || {};

    return recentUsersData || [];
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getUserWorkingHourApi(userId: string | number) {
  try {
    const { data } = await http.get(`/hour_working/${userId}`);

    const { data: userWorkingHoursData } = data || {};

    return userWorkingHoursData || [];
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getCurrentUserInquiriesApi() {
  try {
    const { data } = await http.get('/profile');

    const { user_inquiry } = data || {};

    return user_inquiry;
  } catch (error) {
    console.log(error);
    return null;
  }
}
