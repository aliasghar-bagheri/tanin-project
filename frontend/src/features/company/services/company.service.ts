import { AxiosRequestConfig } from 'axios';
import { ISocialMedia, ISocialMediaCreation } from '@/shared/types';
import { processQueries } from '@/shared/lib/utils';
import { ICompany, ICompanyInquiry, T_CompanyFormData } from '../types';
import { http } from '@/config/axios';

interface GetAllCompaniesResults {
  companies: ICompany[];
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    has_next_page: boolean;
    has_previous_page: boolean;
    last_page: number;
    total_pages: number;
  };
}
interface GetAllInquirysCompanyResults {
  inquiry: ICompanyInquiry[];
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    has_next_page: boolean;
    has_previous_page: boolean;
    last_page: number;
    total_page: number;
  };
}

export async function createNewCompanyApi(company: T_CompanyFormData) {
  return http
    .post('/companies', company, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data);
}

export async function deleteCompanyApi(companyId: number | string) {
  return http.delete(`/companies/${companyId}`).then(({ data }) => data);
}

export async function getAllCompaniesApi(props?: {
  queries?: string;
  options?: AxiosRequestConfig;
}): Promise<GetAllCompaniesResults | null> {
  try {
    const { data } = await http.get(`/companies?${props?.queries}`, props?.options);
    const { companies, pagination } = data || {};

    return { companies, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getCompanyDetailsByIdApi(
  companyId: string,
  options?: AxiosRequestConfig
): Promise<ICompany | null> {
  try {
    const { data } = await http.get(`/companies/${companyId}`, options);

    const company = data.company;
    return company;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getInquiryCompanyStatus(
  companyId: string,
  options?: AxiosRequestConfig
): Promise<{ id: number; name: string; address: string }[] | null> {
  try {
    const { data } = await http.get(`/social_media/${companyId}`, options);

    const socialLinks = data.data;

    return socialLinks;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getInquirysCompanyApi(
  companyId: string,
  props?: { queries?: string; options?: AxiosRequestConfig }
): Promise<GetAllInquirysCompanyResults | null> {
  try {
    const { data } = await http.get(
      `/inquery/company_inquery/${companyId}?${props?.queries}`,
      props?.options
    );

    const { inquiry, pagination } = data || {};

    return { inquiry, pagination };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function addCompanySocialsApi(
  socialMediaLinks: { companyId: string; name: string; link: string }[]
) {
  return http.post('/social_media', socialMediaLinks).then(({ data }) => data);
}

export async function getCompanySocialsApi(
  companyId: string | number,
  options?: AxiosRequestConfig
): Promise<ISocialMedia[]> {
  try {
    const { data } = await http.get(`/social_media/${companyId}`, options);

    const socialLinks = data.data;

    return socialLinks;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getCompanyInquiryStatus(companyId: string | number) {
  try {
    const { data } = await http.get(`/inquery/company_inquery/${companyId}`);

    const { inquiry } = data || {};

    const result = processQueries(inquiry);

    return result;
  } catch (error) {
    console.log(error);
    return { total: 0, draft: 0, rejected: 0, completed: 0, purchased: 0 };
  }
}

export async function createCompanySocialApi(socialMediaData: ISocialMediaCreation) {
  return http
    .post('/social_media', socialMediaData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data)
    .catch((err) => console.log(err));
}

export async function editCompanyApi({
  companyData,
  companyId,
}: {
  companyData: T_CompanyFormData;
  companyId: string | number;
}) {
  return http
    .post(`/companies/${companyId}/update`, companyData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data);
}

export async function deleteCompanySocialApi(socialLinkId: string | number) {
  return http.delete(`/social_media/${socialLinkId}`).then(({ data }) => data);
}
