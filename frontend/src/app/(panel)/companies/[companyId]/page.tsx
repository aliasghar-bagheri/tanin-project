import { Metadata } from 'next';
import { Button } from '@/shared/components/ui/button';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { cookies } from 'next/headers';
import { setCookieOnReq } from '@/shared/lib/utils';
import { notFound } from 'next/navigation';
import queryString from 'query-string';
import { getCompanyDetailsByIdApi } from '@/features/company/services/company.service';
import { getUserApi } from '@/features/auth/services/auth.service';
import CompanyProfile from '@/features/company/components/company-profile';
import CompanySocialLinks from '@/features/company/components/company-social-links';
import CompanyInquiryStatus from '@/features/company/components/company-inquiry-status';
import CompanyInquiryTable from '@/features/company/components/company-inquiry-table';
import ContainerSection from '@/shared/components/ui/container-section';

export const metadata: Metadata = {
  title: 'پروفایل شرکت',
};

export default async function CompanyDetailsPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
  params: Promise<{ companyId: string }>;
}) {
  const { params, searchParams } = props;
  const companyId = (await params).companyId;
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const user = await getUserApi({ options });

  const company = await getCompanyDetailsByIdApi(companyId, options);

  if (!company) notFound();

  const queries = queryString.stringify(searchParams);

  return (
    <ContainerSection className="space-y-3">
      <div className="flex justify-between">
        <Link className="my-3" href="/companies">
          <Button variant="ghost" className="text-xl [&_svg]:size-5 font-medium">
            <ArrowRightIcon />
            لیست شرکت ها
          </Button>
        </Link>
      </div>

      <CompanyProfile
        name={company.name}
        avatarUrl={typeof company.image === 'string' ? company.image : null}
        description={company.description}>
        <CompanySocialLinks companyId={companyId} />
      </CompanyProfile>

      {user && (user.roles === 'general_manager' || user.roles === 'business_manager') && (
        <CompanyInquiryStatus companyId={company.id} />
      )}

      <CompanyInquiryTable companyId={companyId} queries={queries} />
    </ContainerSection>
  );
}
