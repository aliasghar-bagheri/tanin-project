import { http } from '@/config/axios';
import { AccountingFormData } from '../types/accounting.schema';
import { AxiosRequestConfig } from 'axios';

export async function createAccountingForm({
  commodityId,
  inquiryId,
  accountingData,
}: {
  inquiryId: string | number;
  commodityId: string;
  accountingData: AccountingFormData;
}) {
  return http
    .post(
      '/inquery/accounting_store',
      { ...accountingData, commodity_id: commodityId, inquiry_id: inquiryId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}

export async function getAccountingDetailsApi(
  accountingId: string | number,
  props?: { options?: AxiosRequestConfig }
) {
  try {
    const { data } = await http.get(`/inquery/accounting_edit/${accountingId}`, props?.options);

    const { commodity_accounting } = data || {};

    return commodity_accounting;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function editAccountingFormApi({
  accountingData,
  accountingId,
  productId,
}: {
  accountingData: AccountingFormData;
  accountingId: string;
  productId: string;
}) {
  return http
    .post(
      '/inquery/accounting_update',
      { ...accountingData, accounting_id: accountingId, commodity_id: productId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}

export async function deleteAccountingCommentApi({
  accountingId,
}: {
  accountingId: string | number;
}) {
  return http
    .post('/inquery/accounting_delete', { accounting_id: accountingId })
    .then(({ data }) => data);
}
