import { AxiosRequestConfig } from 'axios';
import { InquiryStatus, IInquiry, IPagination } from '@/shared/types';
import { http } from '@/config/axios';
import { IProductDetail } from '@/features/inquiry-product/types/inquiry-product.schema';
import { IInquiryDetails, InquiryFormData, IUserInquiry } from '../types/inquiry.schema';

export async function getAllInquiriesApi(props?: {
  queries?: string;
  options?: AxiosRequestConfig;
}): Promise<{ pagination: IPagination; inquiry: IInquiry[] } | null> {
  try {
    const { data } = await http.get(`/inquery?${props?.queries}`, props?.options);
    const { inquery: inquiry, pagination } = data || {};

    return { inquiry, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getCommodityDetailsApi(
  commodity_id: string | number,
  options?: AxiosRequestConfig
): Promise<IProductDetail | null> {
  try {
    const { data } = await http.get(`/inquery/commodity_details/${commodity_id}`, options);

    return data.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getInquiriesUserApi(
  userId: string | number,
  props?: { queries?: string; options?: AxiosRequestConfig }
): Promise<{ pagination: IPagination; user_inquiry: IUserInquiry[] } | null> {
  try {
    const { data } = await http.get(
      `/users/user_inquiry/${userId}?${props?.queries}`,
      props?.options
    );

    const { user_inquiry, pagination } = data || {};

    return { user_inquiry, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getUserAccessInquiryApi(tenderId: string | number): Promise<{
  users_inquiry: IInquiryDetails['users_inquiry'];
  users_system: IInquiryDetails['users_inquiry'];
} | null> {
  try {
    const { data } = await http.get(`/inquery/profile/${tenderId}`);

    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getInquiryDetailsByIdApi(
  inquiryId: string | number,
  options?: AxiosRequestConfig
): Promise<IInquiryDetails | null> {
  try {
    const { data } = await http.get(`/inquery/profile/${inquiryId}`, options);

    const { users_inquiry, inquery: inquiry } = data || {};

    return { users_inquiry, inquiry };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function createNewInquiryApi(inquiryData: InquiryFormData) {
  return http
    .post('/inquery', inquiryData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Accept: 'application/json',
      },
    })
    .then(({ data }) => data);
}

export async function editInquiryApi({
  inquiryId,
  inquiryData,
}: {
  inquiryId: string | number;
  inquiryData: InquiryFormData;
}) {
  return http
    .post(
      '/inquery/update',
      { ...inquiryData, inquiry_id: inquiryId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}

export async function editInquiryStatusApi({
  inquiryId,
  statusValue,
}: {
  inquiryId: string | number;
  statusValue: InquiryStatus;
}) {
  return http
    .post('/inquery/update_inquiry_status', {
      inquiry_id: inquiryId,
      inquiry_status: statusValue,
    })
    .then(({ data }) => data);
}

export async function updateUsersAccessApi(
  inquiryId: string | number,
  users: IInquiryDetails['users_inquiry']
) {
  return http
    .post('/inquery/add_permission', { inquiry_id: inquiryId, users })
    .then(({ data }) => data);
}

export async function deleteInquiryApi(inquiryId: string | number) {
  return http.post('/inquery/delete', { inquiry_id: inquiryId }).then(({ data }) => data);
}

export async function getUserProfileDetailsApi(
  userId: string | number,
  options: AxiosRequestConfig
) {
  try {
    const { data: userData } = await http.get(`/users/${userId}`, options);

    const { data } = userData || {};

    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}
