import AccountingFormWrapper from "@/features/accounting/components/accounting-form-wrapper";
import { getAccountingDetailsApi } from "@/features/accounting/services/accounting.service";
import { setCookieOnReq } from "@/shared/lib/utils";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

export default async function AccountingFormEditingPage(props: {
  params: Promise<{ accountingId: string; inquiryId: string; productId: string }>;
}) {
  const params = await props.params;

  const { accountingId, productId, inquiryId } = params;

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const accountingFormData = await getAccountingDetailsApi(accountingId, { options });

  if (!accountingFormData) notFound();

  return (
    <AccountingFormWrapper
      mode="UPDATE"
      productId={productId}
      inquiryId={inquiryId}
      accountingId={accountingId}
      initialData={accountingFormData}
    />
  );
}
