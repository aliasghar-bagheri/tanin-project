import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import InquiryFormWrapper from '@/features/inquiry/components/inquiry-form-wrapper';
import { getInquiryDetailsByIdApi } from '@/features/inquiry/services/inquiry.service';

export default async function EditInquiryPage(props: { params: Promise<{ inquiryId: string }> }) {
  const params = await props.params;
  const inquiryId = params.inquiryId;

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const inquiryData = await getInquiryDetailsByIdApi(inquiryId, options);

  if (!inquiryData) notFound();

  return <InquiryFormWrapper mode="UPDATE" initialData={inquiryData.inquiry} />;
}
