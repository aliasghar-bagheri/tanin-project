import ProductAnswerFormWrapper from "@/features/inquiry-product/components/product-answer-form-wrapper";

export default async function CreateFormPage(props: {
  params: Promise<{ inquiryId: string; productId: string }>;
}) {
  const params = await props.params;

  const { inquiryId, productId } = params || {};

  return <ProductAnswerFormWrapper mode="CREATE" inquiryId={inquiryId} productId={productId} />;
}
