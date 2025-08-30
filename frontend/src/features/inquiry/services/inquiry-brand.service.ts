import { http } from '@/config/axios';
import { IInquiryBrand, InquiryBrandFormData } from '../types/inquiry-brand.schema';
import { AxiosRequestConfig } from 'axios';
import { IPagination } from '@/shared/types';

export async function getAllInquiryBrandsApi(props?: {
  queries?: string;
  options?: AxiosRequestConfig;
}): Promise<{ brands: IInquiryBrand[]; pagination: IPagination } | null> {
  try {
    const { data } = await http.get(`/inquery/brand?${props?.queries}`, props?.options);

    const { brands, pagination } = data || {};

    return { brands, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function updateInquiryBrandApi({
  id,
  data,
}: {
  id: string | number;
  data: InquiryBrandFormData;
}) {
  return await http.put(`/inquery/brand/${id}`, data).then((data) => data.data);
}

export async function createInquiryBrandApi(data: InquiryBrandFormData) {
  return await http.post('/inquery/brand', data).then((data) => data.data);
}

export async function deleteInquiryBrandApi(brandId: string | number) {
  return await http.delete(`/inquery/brand/${brandId}`).then((data) => data.data);
}
