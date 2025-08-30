import { setCookieOnReq } from "@/shared/lib/utils";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import ProductAnswerFormWrapper from "@/features/inquiry-product/components/product-answer-form-wrapper";
import { getProductAnswerDetailsApi } from "@/features/inquiry-product/services/inquiry-product.service";

export default async function EditFormPage(props: {
  params: Promise<{ inquiryId: string; productId: string; answerId: string }>;
}) {
  const params = await props.params;
  const { answerId, productId, inquiryId } = params;

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const detailsAnswer = await getProductAnswerDetailsApi(answerId, { options });

  if (!detailsAnswer) notFound();

  return (
    <ProductAnswerFormWrapper
      mode="UPDATE"
      productId={productId}
      inquiryId={inquiryId}
      answerId={answerId}
      initialData={detailsAnswer}
    />
  );
}
