import CompanyInfo from '@/features/invoice/components/company-info';
import ProformaInvoiceWrapper from '@/features/invoice/components/proforma-invoice-wrapper';
import { getProformaInvoiceApi } from '@/features/invoice/services/invoice.service';
import BackButton from '@/shared/components/ui/back-button';
import ContainerSection from '@/shared/components/ui/container-section';
import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

export default async function ProformaInvoice(props: { params: Promise<{ inquiryId: string }> }) {
  const params = await props.params;
  const inquiryId = params.inquiryId;

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const proformaInvoiceData = await getProformaInvoiceApi({ inquiryId, options });

  if (!proformaInvoiceData) notFound();

  const { company, proformaInvoice, inquiryNumber } = proformaInvoiceData;

  return (
    <ContainerSection className="space-y-3">
      <BackButton />
      <CompanyInfo company={company} />
      <ProformaInvoiceWrapper
        proformaInvoice={proformaInvoice}
        companyInfo={company}
        inquiryNumber={inquiryNumber}
      />
    </ContainerSection>
  );
}
