import AccountingFormWrapper from "@/features/accounting/components/accounting-form-wrapper";

export default async function AccountingFormCreationPage(props: {
  params: Promise<{ inquiryId: string; productId: string }>;
}) {
  const params = await props.params;
  const { inquiryId, productId } = params || {};

  return <AccountingFormWrapper mode="CREATE" productId={productId} inquiryId={inquiryId} />;
}
