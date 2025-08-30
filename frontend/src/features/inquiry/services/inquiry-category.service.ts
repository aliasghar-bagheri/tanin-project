import { http } from '@/config/axios';
import { IInquiryCategory, InquiryCategoryFormData } from '../types/inquiry-category.schema';
import { AxiosRequestConfig } from 'axios';
import { IPagination } from '@/shared/types';

export async function getAllInquiryCategoriesApi(props?: {
  queries?: string;
  options?: AxiosRequestConfig;
}): Promise<{ categories: IInquiryCategory[]; pagination: IPagination } | null> {
  try {
    const { data } = await http.get(`/inquery/category?${props?.queries}`, props?.options);

    const { categories, pagination } = data || {};

    return { categories, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function updateInquiryCategoryApi({
  id,
  data,
}: {
  id: string | number;
  data: InquiryCategoryFormData;
}) {
  return await http.put(`/inquery/category/${id}`, data).then((data) => data.data);
}

export async function createInquiryCategoryApi(data: InquiryCategoryFormData) {
  return await http.post('/inquery/category', data).then((data) => data.data);
}

export async function deleteInquiryCategoryApi(categoryId: string | number) {
  return await http.delete(`/inquery/category/${categoryId}`).then((data) => data.data);
}
