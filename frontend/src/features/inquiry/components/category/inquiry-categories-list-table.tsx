import Filter from '@/shared/components/ui/filter-selector';
import Pagination from '@/shared/components/ui/pagination';
import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { Suspense } from 'react';
import { inquiryCategoriesColumns } from '../columns';
import { DataTable } from '@/shared/components/ui/data-table';
import { getAllInquiryCategoriesApi } from '../../services/inquiry-category.service';

export default async function InquiryCategoriesListTable({ queries }: { queries?: string }) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);
  const { categories, pagination } = (await getAllInquiryCategoriesApi({ queries, options })) || {};

  return (
    <>
      <DataTable columns={inquiryCategoriesColumns} data={categories} />
      <div className="w-full flex items-center justify-between gap-x-2">
        <Suspense>
          <Filter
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
          <Pagination totalPages={pagination?.total_pages || 0} />
        </Suspense>
      </div>
    </>
  );
}
