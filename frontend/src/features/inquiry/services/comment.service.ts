import { http } from '@/config/axios';

export interface GetDetailsAnswer {
  attached: 'بله' | 'خیر';
  attached_path: string[];
  forward_to: string;
  forward_user: (string | number)[];
  builder_contry: string;
  builder_price: number;
  commodity_code: string;
  currency_unit: string;
  commodity_id: number;
  company_order: 'ایرانی' | 'خارجی';
  purchase_country: string;
  count: number;
  created_at: string;
  description: string;
  duration_receipt: string;
  id: number;
  match: 'بله' | 'خیر';
  offer_brand: string;
  offer_name_english: string;
  offer_name_persian: string;
  updated_at: string;
  user_id: number;
}

export async function createNewSubCommentApi({
  answerId,
  inquiryId,
  subCommentData,
  forwardUsers,
}: {
  answerId: string | number;
  inquiryId: string | number;
  forwardUsers: (string | number)[];
  subCommentData: {
    forward_to: number | string;
    description?: string;
  };
}) {
  return http
    .post(`/comments`, {
      ...subCommentData,
      forward_to: `${subCommentData.forward_to}`,
      forward_user: forwardUsers,
      answer_id: answerId,
      inquiry_id: inquiryId,
    })
    .then(({ data }) => data);
}

export async function deleteSubCommentAnswerApi({ answerId }: { answerId: string | number }) {
  return http.delete(`/comments/${answerId}`).then(({ data }) => data);
}

export async function editSubCommentApi({
  answerId,
  inquiryId,
  forwardUsers,
  subCommentData,
  subCommentId,
}: {
  answerId: string | number;
  inquiryId: string | number;
  forwardUsers: (string | number)[];
  subCommentId: string | number;
  subCommentData: {
    forward_to: string | number;
    description?: string;
  };
}) {
  return http
    .put(`/comments/${subCommentId}`, {
      ...subCommentData,
      forward_to: `${subCommentData.forward_to}`,
      forward_users: forwardUsers,
      answer_id: answerId,
      inquiry_id: inquiryId,
    })
    .then(({ data }) => data);
}

export async function getSubCommentDetailsApi({
  subCommentId,
}: {
  subCommentId: string | number;
}): Promise<GetDetailsAnswer | null> {
  try {
    const { data: subCommentData } = await http.get(`/comments/${subCommentId}`);

    const { data } = subCommentData || {};

    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}
