import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { getAllInquiryBrandsApi } from '../../services/inquiry-brand.service';
import { inquiryBrandColumns } from '../columns';
import { DataTable } from '@/shared/components/ui/data-table';
import { Suspense } from 'react';
import FilterSelector from '@/shared/components/ui/filter-selector';
import Pagination from '@/shared/components/ui/pagination';

export default async function InquiryBrandListTable({ queries }: { queries: string }) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);
  const data = await getAllInquiryBrandsApi({
    queries,
    options,
  });

  if (!data) return null;

  const { brands, pagination } = data;

  return (
    <>
      <DataTable columns={inquiryBrandColumns} data={brands} />
      <div className="w-full flex items-center justify-between gap-x-2">
        <Suspense>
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
          <Pagination totalPages={pagination.total_pages} />
        </Suspense>
      </div>
    </>
  );
}
