import { companyInquiryColumns } from '@/features/company/components/columns';
import { getInquirysCompanyApi } from '@/features/company/services/company.service';
import FilterRemover from '@/shared/components/filter-remover';
import { DataTable } from '@/shared/components/ui/data-table';
import FilterSelector from '@/shared/components/ui/filter-selector';
import Pagination from '@/shared/components/ui/pagination';
import Search from '@/shared/components/ui/search';
import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';

export default async function CompanyInquiryTable({
  companyId,
  queries,
}: {
  companyId: string;
  queries?: string;
}) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const inquirysCompanyData = await getInquirysCompanyApi(companyId, { queries, options });

  const { inquiry, pagination } = inquirysCompanyData || {};

  return (
    <>
      <div className="flex items-center gap-x-2">
        <Search placeholder="شماره استعلام" />
        <FilterSelector
          name="created_at"
          options={[
            {
              label: 'جدیدترین ها',
              value: 'desc',
            },
            {
              label: 'قدیمی ترین ها',
              value: 'asc',
            },
          ]}
          placeholder="مرتب سازی براساس"
        />
        <FilterSelector
          name="status"
          options={[
            {
              label: 'کامل شده',
              value: 'confirmed',
            },
            {
              label: 'پیش نویس',
              value: 'under_review',
            },
            {
              label: 'مختومه',
              value: 'rejected',
            },
            {
              label: 'پروژه خرید',
              value: 'purchased',
            },
          ]}
          placeholder="وضعیت استعلام"
        />
        <FilterRemover />
      </div>
      <DataTable columns={companyInquiryColumns} data={inquiry} />
      <div className="w-full flex items-center justify-between gap-x-2">
        <FilterSelector
          name="per_page"
          placeholder="10"
          options={[
            {
              label: '10',
              value: '10',
            },
            {
              label: '20',
              value: '20',
            },
          ]}
        />
        <Pagination totalPages={pagination?.total_page ?? 0} />
      </div>
    </>
  );
}
