import CompanyFormWrapper from '@/features/company/components/company-form-wrapper';
import CompanySocialsFormWrapper from '@/features/company/components/company-socials-form-wrapper';
import { getCompanyDetailsByIdApi } from '@/features/company/services/company.service';
import { setCookieOnReq } from '@/shared/lib/utils';
import { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'ویرایش شرکت',
};

export default async function EditComapnyPage(props: { params: Promise<{ companyId: string }> }) {
  const params = await props.params;
  const companyId = params.companyId;

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const companyDetails = await getCompanyDetailsByIdApi(companyId, options);

  if (!companyDetails) return notFound();

  return (
    <div className="space-y-4">
      <CompanyFormWrapper mode="UPDATE" initialData={companyDetails} companyId={companyId} />
      <div className="py-10 px-14 bg-white rounded-lg space-y-5">
        <h3 className="text-xl font-medium">شبکه های اجتماعی شرکت</h3>
        <CompanySocialsFormWrapper companyId={companyId} />
      </div>
    </div>
  );
}
