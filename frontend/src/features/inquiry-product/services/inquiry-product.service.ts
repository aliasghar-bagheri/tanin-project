import { http } from '@/config/axios';
import { AxiosRequestConfig } from 'axios';
import { ProductAnswerFormData } from '../types/inquiry-product.schema';

export async function getProductAnswerDetailsApi(
  answerId: string | number,
  props?: { options?: AxiosRequestConfig }
) {
  try {
    const { data } = await http.get(`/inquery/answer_update/${answerId}`, props?.options);

    const { result } = data || {};

    return result;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function createNewProductAnswerApi({
  answerData,
  inquiryId,
  productId,
}: {
  answerData: ProductAnswerFormData;
  inquiryId: string | number;
  productId: string | number;
}) {
  return http
    .post(
      '/inquery/commodity_answer',
      { ...answerData, inquiry_id: inquiryId, commodity_id: productId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}
export async function editProductAnswerApi({
  answerData,
  inquiryId,
  productId,
  answerId,
}: {
  answerData: ProductAnswerFormData;
  inquiryId: string | number;
  productId: string | number;
  answerId: string | number;
}) {
  return http
    .post(
      '/inquery/answer_update',
      { ...answerData, inquiry_id: inquiryId, commodity_id: productId, answer_id: answerId },
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    .then(({ data }) => data);
}

export async function deleteProductAnswerApi({ answerId }: { answerId: string | number }) {
  return http.post('/inquery/answer_delete', { answer_id: answerId }).then(({ data }) => data);
}

export async function editProductConfirmationApi({ answerId }: { answerId: string | number }) {
  return http.post('/inquery/approve_answer', { answer_id: answerId }).then(({ data }) => data);
}
