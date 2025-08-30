import { AxiosRequestConfig } from 'axios';
import { http } from '@/config/axios';
import { ISystemLog } from '@/shared/types';

interface I_GetSystemLogsResponse {
  data: ISystemLog[];
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    total_page: number;
  };
}

export async function getAllSystemLogsApi(props?: {
  queries?: string;
  options?: AxiosRequestConfig;
}): Promise<I_GetSystemLogsResponse | null> {
  try {
    const { data: systemLogs } = await http.get(`/history?${props?.queries}`, props?.options);

    const { data, pagination } = systemLogs || {};
    return { data, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getInquiryLogsApi(
  inquiryNumber: number | string,
  props?: {
    queries?: string;
    options?: AxiosRequestConfig;
  }
): Promise<I_GetSystemLogsResponse | null> {
  try {
    const { data: inquiryLogs } = await http.get(
      `/history/inquiry/${inquiryNumber}?${props?.queries}`,
      props?.options
    );
    const { data, pagination } = inquiryLogs || {};
    return { data, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}
