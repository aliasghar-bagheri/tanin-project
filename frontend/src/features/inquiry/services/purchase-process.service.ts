import { http } from '@/config/axios';
import { PROCESS_PHASES_DATA } from '../constants';
import { IPurchaseData, IUpdatePurchaseProcess } from '../types/purchase-process.schema';

export async function getPurchaseProcess(inquiryId: string): Promise<IPurchaseData[]> {
  try {
    const { data } = await http.get('/process-buys', {
      params: {
        inquiry_id: inquiryId,
      },
    });

    const { data: purchaseProcess } = data || {};

    return purchaseProcess;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function createPurchaseProcessApi(inquiryId: string) {
  try {
    PROCESS_PHASES_DATA.map(async (purchase_phase) => {
      const { status } = await http.post('/process-buys', {
        ...purchase_phase,
        inquiry_id: inquiryId,
      });
      if (status !== 201) {
        throw new Error('عملیات ایجاد فرایند خرید با مشکل روبرو شد.');
      }
    });
    return { message: 'عملیات فرایند خرید با موفقیت انجام شد.' };
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function updatePurchaseProcess(data: IUpdatePurchaseProcess) {
  const { id, ...purchaseData } = data;

  return http
    .post(`/process-buys/${id}/update`, purchaseData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data);
}

export async function deleteFilePurchaseProcess({
  fileName,
  purchaseProcessId,
}: {
  fileName: string;
  purchaseProcessId: number | string;
}) {
  return http
    .delete(`/process-buys/${purchaseProcessId}/delete-file/${fileName}`)
    .then(({ data }) => data);
}
