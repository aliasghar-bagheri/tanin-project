import { http } from '@/config/axios';
import { AxiosRequestConfig } from 'axios';
import { IProformaInvoice, T_ProformaInvoiceFormData } from '../types/invoice.schema';
import { ICompany } from '@/features/company/types';

export async function createProformaInvoiceApi({
  inquiryId,
  invoiceData,
}: {
  inquiryId: string;
  invoiceData: T_ProformaInvoiceFormData['transaction'];
}) {
  return http
    .post(
      '/inquery/proforma_invoice',
      { proforma_invoice: invoiceData, inquiryId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}

export async function updateProformaInvoiceApi({
  invoiceId,
  invoiceData,
}: {
  invoiceId: string | number;
  invoiceData: T_ProformaInvoiceFormData['transaction'];
}) {
  return http
    .post(
      '/inquery/update_proforma_invoice',
      { proforma_invoice: invoiceData, inquiry_id: invoiceId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}

export async function deleteProformaInvoiceApi({ invoiceId }: { invoiceId: string | number }) {
  return http
    .post(
      '/inquery/delete_proforma_invoice',
      { inquiry_id: invoiceId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}

export async function getAllProformaInvoicesApi(
  tenderId: string | number,
  props?: {
    queries?: string;
    options?: AxiosRequestConfig;
  }
): Promise<IProformaInvoice[]> {
  try {
    const { data: proformaInvoices } = await http.get(
      `/inquery/show_proforma_invoice/${tenderId}?${props?.queries}`,
      props?.options
    );
    const { data } = proformaInvoices || {};

    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getProformaInvoiceApi({
  inquiryId,
  options,
}: {
  inquiryId: string | number;
  options?: AxiosRequestConfig;
}): Promise<{
  company: ICompany;
  proformaInvoice: IProformaInvoice[];
  inquiryNumber: number;
} | null> {
  try {
    const { data } = await http.get(`/inquery/proforma_invoice/${inquiryId}`, options);

    console.log(data);

    const { all_performa_invoice: proformaInvoice, company, inquiry_number: inquiryNumber } = data;

    return { proformaInvoice, company, inquiryNumber };
  } catch (error) {
    console.log(error);
    return null;
  }
}
